#!/bin/bash

set -e

# Determine the script's own directory to find the project root
SCRIPT_DIR=$( cd -- "$( dirname -- "${BASH_SOURCE[0]}" )" &> /dev/null && pwd )
PROJECT_ROOT="$SCRIPT_DIR/.."

# --- CONFIGURATION ---
export FILLER_SCRIPT="$PROJECT_ROOT/generator/fill_sketch.js"
export ENHANCER_SCRIPT="$PROJECT_ROOT/generator/enhance_program.js"
export NUM_PROGRAMS_PER_SKETCH=5
export PROJECT_ROOT # Export for the subshell

# --- TIMEOUT SETUP ---
TIMEOUT_CMD="timeout"
if ! command -v $TIMEOUT_CMD &> /dev/null; then
    TIMEOUT_CMD="gtimeout"
    if ! command -v $TIMEOUT_CMD &> /dev/null; then
        echo "Error: 'timeout' or 'gtimeout' command not found."
        echo "On macOS, you can install it with: brew install coreutils"
        exit 1
    fi
fi

if [ ! -f "$FILLER_SCRIPT" ]; then
    echo "Error: The filler script was not found at $FILLER_SCRIPT"
    exit 1
fi

if [ ! -f "$ENHANCER_SCRIPT" ]; then
    echo "Error: The enhancer script was not found at $ENHANCER_SCRIPT"
    exit 1
fi

# --- PROCESSING FUNCTION ---
# This function is run in a subshell with a timeout
process_sketch() {
    local i=$1 # Use local to avoid clashes
    local SKETCH_DIR="$PROJECT_ROOT/sketches/sketch_$i"
    local SKETCH_FILE="$SKETCH_DIR/sketch.js"

    if ! [ -d "$SKETCH_DIR" ] || ! [ -f "$SKETCH_FILE" ]; then
        echo "Warning: Sketch file not found for sketch_$i at $SKETCH_FILE"
        return 0 # Not an error, just skip
    fi

    echo "--- Processing sketch_$i ---"
    
    # 1. Fill the sketch to generate the base programs
    echo "Generating programs for sketch_$i..."
    node "$FILLER_SCRIPT" "$SKETCH_FILE" "$NUM_PROGRAMS_PER_SKETCH"
    
    # 2. Verify and Enhance the programs that were just created
    echo "Verifying and Enhancing programs for sketch_$i..."
    for j in $(seq 1 "$NUM_PROGRAMS_PER_SKETCH"); do
      local SKETCH_ID="sketch_$i"
      local PROGRAM_FILE="$SKETCH_DIR/${SKETCH_ID}_program_${j}.js"
      if [ -f "$PROGRAM_FILE" ]; then
        # Verify syntax of the newly generated program
        if ! node -c "$PROGRAM_FILE" >/dev/null 2>&1; then
            echo "!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!"
            echo "BUG DETECTED: fill_sketch.js produced a syntactically incorrect file: $PROGRAM_FILE"
            echo "This indicates a bug in the generator logic."
            echo "Reason:"
            node -c "$PROGRAM_FILE"
            echo "!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!"
            return 1 # Exit with an error to stop the main script
        fi

        # Enhance the now-verified program
        node "$ENHANCER_SCRIPT" "$PROGRAM_FILE"
        
        # Verify syntax of the enhanced program
        local ENHANCED_FILE="$SKETCH_DIR/enhanced_${SKETCH_ID}_program_${j}.js"
        if [ -f "$ENHANCED_FILE" ]; then
            if ! node -c "$ENHANCED_FILE" >/dev/null 2>&1; then
                echo "!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!"
                echo "BUG DETECTED: enhance_program.js produced a syntactically incorrect file: $ENHANCED_FILE"
                echo "This indicates a bug in the enhancer logic."
                echo "Reason:"
                node -c "$ENHANCED_FILE"
                echo "!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!"
                return 1 # Exit with an error to stop the main script
            fi
        else
            echo "Warning: Enhanced program file not found: $ENHANCED_FILE"
        fi
      else
        echo "Warning: Generated program file not found: $PROGRAM_FILE"
      fi
    done
    echo ""
}
export -f process_sketch # Make the function available to subshells

# --- MAIN LOOP ---
for i in {1..60}; do
    # Run the processing function in a subshell with a timeout
    if ! $TIMEOUT_CMD 10s bash -c "process_sketch $i"; then
        exit_code=$?
        if [ $exit_code -eq 124 ]; then
            echo "!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!"
            echo "BUG DETECTED: Processing sketch_$i timed out after 10 seconds."
            echo "!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!"
            exit 1
        elif [ $exit_code -eq 2 ]; then
            echo "!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!"
            echo "INCORRECT SKETCH: Skipping sketch_$i."
            echo "!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!"
        elif [ $exit_code -ne 0 ]; then
            echo "ERROR: Processing sketch_$i failed. See the bug report above."
            exit 1
        fi
    fi
done

echo "All sketches processed successfully."
