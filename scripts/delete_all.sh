#!/bin/bash

# This script deletes all generated program files from the sketch directories.

# Determine the script's own directory to find the project root
SCRIPT_DIR=$( cd -- "$( dirname -- "${BASH_SOURCE[0]}" )" &> /dev/null && pwd )
PROJECT_ROOT="$SCRIPT_DIR/.."

# Loop through all sketch directories using an absolute path
for sketch_dir in "$PROJECT_ROOT"/sketches/sketch_*; do
  # Check if it is a directory
  if [ -d "$sketch_dir" ]; then
    echo "Cleaning $sketch_dir..."
    # Find and delete all files containing "_program_" in their name
    find "$sketch_dir" -type f -name '*_program_*.js' -print -delete
    echo "Done cleaning $sketch_dir."
    echo ""
  fi
done

echo "All sketch directories cleaned."