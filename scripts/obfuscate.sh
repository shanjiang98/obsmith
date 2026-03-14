#!/bin/bash

set -e

# Determine the script's own directory to find the project root
SCRIPT_DIR=$( cd -- "$( dirname -- "${BASH_SOURCE[0]}" )" &> /dev/null && pwd )
PROJECT_ROOT="$SCRIPT_DIR/.."

JS_CONFUSER_SCRIPT="$PROJECT_ROOT/obfuscators/js-confuser/starter.js"
JS_OBFUSCATOR_SCRIPT="$PROJECT_ROOT/obfuscators/javascript-obfuscator/starter.ts"

if [ ! -f "$JS_CONFUSER_SCRIPT" ] || [ ! -f "$JS_OBFUSCATOR_SCRIPT" ]; then
    echo "Error: Obfuscator starter scripts not found."
    exit 1
fi

# Loop through each sketch directory using an absolute path
for sketch_dir in "$PROJECT_ROOT"/sketches/sketch_*; do
    if [ -d "$sketch_dir" ]; then
        echo "--- Obfuscating programs in $sketch_dir ---"

        # Find all "enhanced" program files to use as input for obfuscation
        find "$sketch_dir" -maxdepth 1 -type f -name 'enhanced_*.js' | while read -r enhanced_file; do
            if [ -f "$enhanced_file" ]; then
                echo "Processing $enhanced_file..."
                # Run both obfuscators on the enhanced file
                node "$JS_CONFUSER_SCRIPT" "$enhanced_file"
                ts-node "$JS_OBFUSCATOR_SCRIPT" "$enhanced_file"
            fi
        done
        echo ""
    fi
done

echo "All sketches have been obfuscated."