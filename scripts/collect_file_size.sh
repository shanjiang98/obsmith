#!/bin/bash

# This script collects the file size of all files in the sketches directory
# and writes the information to a CSV file.

# Determine the script's own directory to find the project root
SCRIPT_DIR=$( cd -- "$( dirname -- "${BASH_SOURCE[0]}" )" &> /dev/null && pwd )
PROJECT_ROOT="$SCRIPT_DIR/.."

# Output file configuration
output_csv="$PROJECT_ROOT/results/size.csv"

# Create the results directory if it doesn't exist
mkdir -p "$(dirname "$output_csv")"

# Write the header to the CSV file
echo "File,Size(Bytes)" > "$output_csv"

# Find all files within the sketches directory, get their size, and append to the CSV
# We change directory to the project root to easily get relative paths.
cd "$PROJECT_ROOT"
find sketches -type f | while read -r file_path; do
    # Get file size in bytes, compatible with both macOS and Linux
    if [[ "$(uname)" == "Darwin" ]]; then
        file_size_bytes=$(stat -f%z "$file_path")
    else
        file_size_bytes=$(stat -c%s "$file_path")
    fi

    # Write the relative file path and its size to the CSV
    echo "$file_path,$file_size_bytes" >> "$output_csv"
done

echo "File size collection complete. Results are in $output_csv"
