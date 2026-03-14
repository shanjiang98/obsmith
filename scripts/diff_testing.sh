#!/bin/bash

# Determine the script's own directory to find the project root
SCRIPT_DIR=$( cd -- "$( dirname -- "${BASH_SOURCE[0]}" )" &> /dev/null && pwd )
PROJECT_ROOT="$SCRIPT_DIR/.."

# Create necessary directories
mkdir -p "$PROJECT_ROOT/results/bugs"
performance_log="$PROJECT_ROOT/results/performance.txt"
echo "File,ExecutionTime(s),ExitCode" > "$performance_log"

# Check for timeout command
TIMEOUT_CMD="timeout"
if ! command -v $TIMEOUT_CMD &> /dev/null; then
    TIMEOUT_CMD="gtimeout"
    if ! command -v $TIMEOUT_CMD &> /dev/null; then
        echo "Error: 'timeout' or 'gtimeout' command not found."
        exit 1
    fi
fi

# Loop through each sketch directory
for i in $(seq 1 60); do
    sketch_dir="$PROJECT_ROOT/sketches/sketch_$i"
    if [ -d "$sketch_dir" ]; then
        sketch_name=$(basename "$sketch_dir")
        echo "--- Processing $sketch_name ---"

        # Find all baseline files
        find "$sketch_dir" -maxdepth 1 -type f -name 'enhanced_*.js' \
            ! -name '*_obfuscated_*.js' ! -name '*_confused_*.js' | while read -r baseline_file; do
            
            baseline_filename=$(basename "$baseline_file")
            baseline_name_no_ext=$(basename "$baseline_filename" .js)
            echo "  Baseline: $sketch_name/$baseline_filename"

            # Run and time the baseline program, capturing its output and exit code
            exec_time_and_baseline_output=$({ TIMEFORMAT='EXEC_TIME:%R'; time ($TIMEOUT_CMD 15s node "$baseline_file" 2>&1); } 2>&1)
            baseline_exit_code=$?
            exec_time=$(echo "$exec_time_and_baseline_output" | grep 'EXEC_TIME:' | cut -d: -f2)
            baseline_output=$(echo "$exec_time_and_baseline_output" | grep -v 'EXEC_TIME:')
            echo "$sketch_name/$baseline_filename,$exec_time,$baseline_exit_code" >> "$performance_log"

            # Find all corresponding variants
            find "$sketch_dir" -maxdepth 1 -type f -name "${baseline_name_no_ext}_*.js" | while read -r variant_file; do
                if [ "$variant_file" = "$baseline_file" ]; then continue; fi

                variant_filename=$(basename "$variant_file")
                variant_name_no_ext=$(basename "$variant_filename" .js)
                echo "    Testing $sketch_name/$variant_filename..."

                # Run and time the variant, capturing its output and exit code
                exec_time_and_variant_output=$({ TIMEFORMAT='EXEC_TIME:%R'; time ($TIMEOUT_CMD 15s node "$variant_file" 2>&1); } 2>&1)
                variant_exit_code=$?
                exec_time=$(echo "$exec_time_and_variant_output" | grep 'EXEC_TIME:' | cut -d: -f2)
                variant_output=$(echo "$exec_time_and_variant_output" | grep -v 'EXEC_TIME:')
                echo "$sketch_name/$variant_filename,$exec_time,$variant_exit_code" >> "$performance_log"

                # --- UPDATED BUG REPORTING LOGIC ---
                bug_report_file="$PROJECT_ROOT/results/bugs/${variant_name_no_ext}_bug_report.log"
                
                # Always filter the stack traces for a fair comparison
                filtered_baseline_output=$(echo "$baseline_output" | grep -v "    at ")
                filtered_variant_output=$(echo "$variant_output" | grep -v "    at ")

                # Condition 1: Exit codes are different
                exit_codes_differ=false
                if [ "$baseline_exit_code" -ne "$variant_exit_code" ]; then
                    exit_codes_differ=true
                fi

                # Condition 2: Outputs are different
                outputs_differ=false
                diff_output=$(diff <(echo "$filtered_baseline_output") <(echo "$filtered_variant_output"))
                if [ -n "$diff_output" ]; then
                    outputs_differ=true
                fi

                # Determine final outcome
                # If both the baseline and the variant timed out (exit code 124),
                # we consider it a PASS because their behavior is consistent (both hang).
                # We ignore potential output differences in this specific case because they can be non-deterministic.
                if [ "$baseline_exit_code" -eq 124 ] && [ "$variant_exit_code" -eq 124 ]; then
                    echo "      PASS: Both baseline and variant timed out (consistent behavior)."
                elif [ "$exit_codes_differ" = true ] || [ "$outputs_differ" = true ]; then
                    # FAIL: At least one condition for a bug is met.
                    {
                        if [ "$exit_codes_differ" = true ]; then
                            echo "REASON: Exit Code Mismatch"
                            echo "---------------------------------"
                            echo "Baseline Exit Code: $baseline_exit_code"
                            echo "Variant Exit Code:  $variant_exit_code"
                            echo ""
                        fi
                        if [ "$outputs_differ" = true ]; then
                            echo "REASON: Output Difference"
                            echo "---------------------------------"
                            echo "$diff_output"
                            echo ""
                        fi
                        echo "--- Full Baseline Output ---"
                        echo "$baseline_output"
                        echo ""
                        echo "--- Full Variant Output ---"
                        echo "$variant_output"
                    } > "$bug_report_file"
                    echo "      FAIL: See bug report ($bug_report_file)."
                else
                    # PASS: Both exit codes and outputs are identical.
                    echo "      PASS: Outputs and exit codes are identical."
                fi
            done
        done
        echo ""
    fi
done

echo "Differential testing complete."
