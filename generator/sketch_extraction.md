# `extract_sketch.js` Documentation

## 1. Purpose

The `extract_sketch.js` script is a tool designed to automate the creation of abstract "sketches" from concrete JavaScript programs. Its primary function is to reverse the process of `fill_sketch.js`. Instead of filling in placeholders to create a concrete program, it takes a concrete program and replaces parts of it with placeholders.

This is useful for expanding a test suite. If you have an interesting JavaScript file (e.g., one that revealed a bug in an obfuscator), you can use this script to generate a more abstract version (a sketch). This new sketch can then be used by `fill_sketch.js` to generate hundreds of new, syntactically diverse variants for more robust testing.

## 2. How It Works

The script operates in two main passes over the Abstract Syntax Tree (AST) of the input JavaScript file.

### Pass 1: Candidate Identification

First, the script performs a heuristic analysis to identify variables that are likely to hold numeric or boolean values. It does this by looking for variable declarations and assignments where the initial value is a literal `number` or `boolean`.

For example, in `let x = 10;` and `let y = true;`, the script identifies `x` as a numeric variable and `y` as a boolean variable. These variables become candidates for replacement in the next pass.

### Pass 2: Abstraction and Replacement

In the second pass, the script traverses the AST again and replaces several types of nodes with abstract placeholders, based on a configurable probability:

1.  **Literals**:
    *   `NumericLiteral` (e.g., `42`, `3.14`) is replaced with the identifier `numberLiteral`.
    *   `BooleanLiteral` (e.g., `true`, `false`) is replaced with the identifier `booleanLiteral`.

2.  **Variable References**:
    *   References to variables identified as numeric in Pass 1 are replaced with `numberReference`.
    *   References to variables identified as boolean in Pass 1 are replaced with `booleanReference`.

3.  **Binary and Logical Expressions**:
    *   Common expressions are replaced by placeholder function calls, making the sketch more abstract. The original operator is **discarded** to create a more general sketch.
    *   **Arithmetic Operations** (`+`, `-`, `*`, etc.) become `arithmetic(operand1, operand2)`.
    *   **Relational Operations** (`>`, `===`, `!=`, etc.) become `relation(operand1, operand2)`.
    *   **Logical Operations** (`&&`, `||`) become `logic(operand1, operand2)`.

## 3. Usage

The script is run from the command line using Node.js.

### Syntax

```bash
node generator/extract_sketch.js <path_to_js_file> [probability]
```

### Arguments

*   **`<path_to_js_file>`** (Required): The absolute or relative path to the concrete JavaScript file you want to convert into a sketch.
*   **`[probability]`** (Optional): A floating-point number between `0.0` and `1.0` that a given candidate (a literal, reference, or expression) will be replaced.
    *   If not provided, this defaults to **`0.7`** (70%).
    *   A value of `1.0` means every possible candidate will be replaced.
    *   A value of `0.0` means nothing will be replaced.

### Output

The script will create a new file in the **same directory** as the input file. The new file will be named `[input_file_name]_sketch.js`.

## 4. Example

**Input File (`my_program.js`):**

```javascript
let a = 10;
let b = 20;
let c = a + b;
let d = true;

if (c > 25 && d) {
  console.log("Result is large enough.");
}
```

**Command:**

```bash
node generator/extract_sketch.js my_program.js 0.8
```

**Output File (`my_program_sketch.js`):**

*(Note: The exact output will vary due to the random replacement probability.)*

```javascript
let a = numberLiteral;
let b = numberLiteral;
let c = arithmetic(numberReference, numberReference);
let d = booleanLiteral;

if (logic(relation(numberReference, numberLiteral), booleanReference)) {
  console.log("Result is large enough.");
}
```
