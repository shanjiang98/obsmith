# OBsmith

**LLM-powered JavaScript Obfuscator Testing**

OBsmith is a differential testing framework for JavaScript obfuscators. It generates program variants from LLM-produced "sketches," applies obfuscators under various configurations, and compares runtime outputs to detect correctness bugs.

OBsmith has uncovered **11 previously unknown bugs** in two widely used obfuscators: [JS-Confuser](https://github.com/nicksecure/js-confuser) and [Obfuscator.IO](https://obfuscator.io/). A summary of bugs is available in `bugs/bug_summary.md`.

## How It Works

```
Sketch → Fill → Enhance → Obfuscate → Differential Test
```

1. **Sketch**: LLM-generated JavaScript templates with placeholders (`numberLiteral`, `booleanLiteral`, etc.)
2. **Fill**: Replace placeholders with randomized concrete values
3. **Enhance**: Instrument filled programs to produce observable outputs (baseline)
4. **Obfuscate**: Apply obfuscators with multiple configurations (low/medium/high)
5. **Test**: Compare outputs of obfuscated programs against the baseline; flag discrepancies as bugs

See `example/` for a complete walkthrough of each stage.

## Directory Structure

```
├── driver.sh          # Main pipeline driver script
├── bugs/              # Reported bug cases with original programs
├── generator/         # Sketch filling and enhancement scripts
├── obfuscators/       # Obfuscator starter scripts
├── prompts/           # LLM prompts used for sketch generation
├── results/           # Test outputs (generated at runtime)
├── scripts/           # Workflow scripts
└── sketches/          # LLM-generated sketch templates
```

## Prerequisites

- **Node.js** (v16+) and **npm**
- **ts-node**: `npm install -g ts-node`
- **GNU Coreutils** (for `timeout` / `gtimeout` on macOS):
  - macOS: `brew install coreutils`
  - Linux: `sudo apt-get install coreutils`

## Quick Start

```bash
# Install dependencies
npm install

# Generate programs from sketches
bash scripts/generate.sh

# Obfuscate programs
bash scripts/obfuscate.sh

# Run differential tests
bash scripts/diff_testing.sh
```

Results are written to `results/`. Bug reports appear in `results/bugs/` — if empty, all tests passed.

## Reproducing Reported Bugs

Each directory under `bugs/` contains the original and obfuscated JavaScript for a reported bug. To reproduce:

```bash
node bugs/bug_1/origin.js
node bugs/bug_1/origin_confused_high.js
```

Compare the outputs to observe the behavioral difference.

## Citation

If you use OBsmith in your research, please cite:

```bibtex
@inproceedings{jiang2026obsmith,
    title     = {OBsmith: LLM-powered JavaScript Obfuscator Testing},
    author    = {Shan Jiang and Chenguang Zhu and Sarfraz Khurshid},
    booktitle = {OOPSLA1},
    doi       = {10.1145/3798204},
    year      = {2026}
}
```
