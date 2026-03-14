# Bug Taxonomy and Observed Behaviors

This document provides a taxonomy of the bugs discovered by OBsmith, categorized by the obfuscation tool and the specific nature of the behavioral deviation. This documentation satisfies the requirement for detailed bug categories and observable behaviors for the recorded bug cases.

## 4.3.1 Bugs in JS-Confuser

### Constructor Name Corruption
*   **Description**: JS-Confuser alters the constructor name of classes during obfuscation.
*   **Observable Behavior**: Evaluating `console.log(bx.constructor.name)` produces an obfuscated string (e.g., `kGYAuCb`) instead of the original class name (`Box`). This occurs across all configuration levels (low, medium, high).
*   **Affected Case**: `bug_1`

### eval() Crashes
*   **Description**: Programs that execute correctly in their original form crash after obfuscation because variable renaming is not reflected within string literals passed to `eval()`.
*   **Observable Behavior**: The program terminates with a `ReferenceError` (e.g., `ReferenceError: x is not defined`) at the site of the `eval()` call.
*   **Affected Case**: `bug_2`

### Silent “fixes” of Exceptions
*   **Description**: In medium and high configurations, JS-Confuser modifies control flow or removes code such that programs that should raise exceptions instead complete execution without error.
*   **Observable Behavior**: The baseline program exits with a non-zero exit code and an error message, while the obfuscated variant exits with code `0` and no error.
*   **Affected Cases**: `bug_3`, `bug_6`

### Incorrect Error Handling
*   **Description**: In medium and high configurations, expected exceptions are either suppressed or altered, resulting in the loss of valuable debugging information.
*   **Observable Behavior**: The error message or stack trace in the obfuscated version is significantly different or missing compared to the baseline, making root-cause analysis difficult.
*   **Affected Cases**: `bug_4`, `bug_8`

### Scope Violations
*   **Description**: Variables accessed out of scope return `undefined` post-obfuscation, whereas debug information was available beforehand.
*   **Observable Behavior**: Checksum logs or `console.log` statements show `undefined` for variables that should have concrete values or specific error behaviors in the baseline.
*   **Affected Case**: `bug_7`

### Control-flow Modifications
*   **Description**: Control flow is altered (often via flattening), leading to different return values or early termination.
*   **Observable Behavior**: Difference in the sequence of execution trace logs or the final output values compared to the baseline.
*   **Affected Case**: `bug_3`

### Undefined Value Mishandling
*   **Description**: Undefined values are silently “corrected” or handled inconsistently, altering return types and masking underlying logic errors.
*   **Observable Behavior**: Mismatch in checksum values where a variable is `undefined` in baseline but has a value (or vice versa) in the variant.
*   **Affected Case**: `bug_7`

---

## 4.3.2 Bugs in Obfuscator.IO

### Unhandled Constructs
*   **Description**: Certain valid JavaScript constructs cause the obfuscator to fail or produce invalid code that crashes at runtime.
*   **Observable Behavior**:
    *   **SyntaxError**: The obfuscator fails to produce a file or produces a syntactically invalid one.
    *   **Runtime Crash**: The produced file crashes immediately with errors like `TypeError` or `SyntaxError` when executed.
*   **Affected Cases**:
    *   `bug_9`: Issues with Class Static Blocks.
    *   `bug_10`: Issues with Class expressions.
    *   `bug_11`: General unhandled constructs.

### Type Errors
*   **Description**: Transformed programs result in runtime `TypeErrors`, breaking semantic equivalence, often due to incorrect desugaring of modern features.
*   **Observable Behavior**: The program crashes with a `TypeError` (e.g., `TypeError: _0x481941 is not a function`) when using features like Optional Chaining (`?.`).
*   **Affected Case**: `bug_5`

## Bug Reference Table

| Bug ID | Category | Description | Tool Affected |
| :--- | :--- | :--- | :--- |
| **bug_1** | Constructor Name Corruption | \`console.log(bx.constructor.name)\` produces incorrect results. | JS-Confuser |
| **bug_2** | eval() Crashes | Renaming variables breaks \`eval()\` execution. | JS-Confuser |
| **bug_3** | Control Flow Modification | Programs that should raise exceptions complete without error. | JS-Confuser |
| **bug_4** | Incorrect Error Handling | Expected exceptions are suppressed or altered. | JS-Confuser |
| **bug_5** | Type Errors | Issues with Optional Chaining (\`?.\`) causing \`TypeError\`. | Obfuscator.IO |
| **bug_6** | Silent "fixes" of Exceptions | Programs that should raise exceptions complete without error. | JS-Confuser |
| **bug_7** | Scope Violations and Undefined Mishandling | Variables accessed out of scope return \`undefined\` instead of error. | JS-Confuser |
| **bug_8** | Incorrect Error Handling | Expected exceptions are suppressed or altered. | JS-Confuser |
| **bug_9** | Unhandled Constructs | Issues with Class Static Blocks. | Obfuscator.IO |
| **bug_10** | Unhandled Constructs | Issues with Class expressions. | Obfuscator.IO |
| **bug_11** | Unhandled Constructs | General unhandled constructs causing crashes. | Obfuscator.IO |
