#!/bin/bash

# This script is the main driver for the entire testing pipeline.
# It runs generation, obfuscation, and differential testing in sequence.

# Exit immediately if a command exits with a non-zero status.
set -e

echo "====== STARTING PIPELINE ======"
echo ""

# --- STEP 0: MANUAL SKETCH GENERATION ---
echo "--- Step 0: Generating New Sketches (Manual Step) ---"
echo "This step requires you to use an LLM to generate new sketches for testing."
echo ""
echo "Instructions:"
echo "1. Create a new directory for your sketch (e.g., 'sketches/sketch_11/')."
echo "2. Use the content of 'prompt.txt' as the prompt for your LLM."
echo "3. Save the LLM's output into a file named exactly 'sketch.js' inside the new directory you created."
echo "   Example final file path: 'sketches/sketch_11/sketch.js'"
echo ""
# read -p "Press [Enter] to continue once you have created the new sketch files..."
echo "--- Manual step complete, proceeding with automation ---"
echo ""


echo "--- Step 1: Generating baseline programs ---"
bash ./scripts/generate.sh
echo "--- Generation complete ---"
echo ""

echo "--- Step 2: Obfuscating baseline programs ---"
bash ./scripts/obfuscate.sh
echo "--- Obfuscation complete ---"
echo ""

echo "--- Step 3: Running differential tests ---"
bash ./scripts/diff_testing.sh
echo "--- Differential testing complete ---"
echo ""

echo "====== PIPELINE FINISHED SUCCESSFULLY ======"
