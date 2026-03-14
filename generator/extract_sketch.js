const fs = require('fs');
const path = require('path');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;
const generate = require('@babel/generator').default;
const t = require('@babel/types');

// --- Configuration ---
const REPLACE_PROBABILITY_DEFAULT = 0.7;

// Operator Categories
const ARITHMETIC_OPERATORS = new Set(['+', '-', '*', '/', '%', '**']);
const RELATIONAL_OPERATORS = new Set(['<', '>', '<=', '>=', '===', '!==', '==', '!=']);
const LOGICAL_OPERATORS = new Set(['&&', '||']);
const placeholderFuncNames = ['arithmetic', 'logic', 'relation'];

// --- Utility Functions ---
function shouldReplace(probability) {
  return Math.random() < probability;
}

/**
 * Extracts a "sketch" from a concrete JavaScript file by replacing some literals
 * and variable references with placeholders.
 * @param {string} filePath The absolute path to the JavaScript file.
 * @param {number} probability The chance (0.0 to 1.0) of replacing a candidate.
 */
function extractSketch(filePath, probability) {
  if (!fs.existsSync(filePath)) {
    console.error(`Error: File not found at ${filePath}`);
    process.exit(1);
  }

  const code = fs.readFileSync(filePath, 'utf8');
  const ast = parser.parse(code, { sourceType: 'module' });

  const numericVars = new Set();
  const booleanVars = new Set();

  // --- Pass 1: Identify variables that hold numbers or booleans ---
  traverse(ast, {
    VariableDeclarator(path) {
      const { id, init } = path.node;
      if (!init || !t.isIdentifier(id)) return;

      if (t.isNumericLiteral(init)) {
        numericVars.add(id.name);
      } else if (t.isBooleanLiteral(init)) {
        booleanVars.add(id.name);
      }
    },
    AssignmentExpression(path) {
      const { left, right } = path.node;
      if (!t.isIdentifier(left)) return;

      if (t.isNumericLiteral(right)) {
        numericVars.add(left.name);
      } else if (t.isBooleanLiteral(right)) {
        booleanVars.add(left.name);
      }
    }
  });

  console.log('Identified Numeric Variables:', [...numericVars]);
  console.log('Identified Boolean Variables:', [...booleanVars]);

  // --- Pass 2: Replace literals, references, and expressions ---
  traverse(ast, {
    // Replace numeric literals with numberLiteral
    NumericLiteral(path) {
      if (path.parentPath.isObjectProperty() && path.key === 'key') return;
      if (shouldReplace(probability)) {
        path.replaceWith(t.identifier('numberLiteral'));
      }
    },
    // Replace boolean literals with booleanLiteral
    BooleanLiteral(path) {
      if (shouldReplace(probability)) {
        path.replaceWith(t.identifier('booleanLiteral'));
      }
    },
    // Replace references to identified variables
    Identifier(path) {
      const varName = path.node.name;
      if (!path.isReferencedIdentifier()) return;

      if (numericVars.has(varName) && shouldReplace(probability)) {
        path.replaceWith(t.identifier('numberReference'));
      } else if (booleanVars.has(varName) && shouldReplace(probability)) {
        path.replaceWith(t.identifier('booleanReference'));
      }
    },
    // Replace binary and logical expressions
    'BinaryExpression|LogicalExpression'(path) {
      if (path.findParent((p) => p.isCallExpression() && placeholderFuncNames.includes(p.node.callee.name))) {
        return;
      }

      const operator = path.node.operator;
      let placeholderName;

      if (ARITHMETIC_OPERATORS.has(operator)) {
        placeholderName = 'arithmetic';
      } else if (RELATIONAL_OPERATORS.has(operator)) {
        placeholderName = 'relation';
      } else if (LOGICAL_OPERATORS.has(operator)) {
        placeholderName = 'logic';
      } else {
        return;
      }

      if (shouldReplace(probability)) {
        const placeholderFunc = t.identifier(placeholderName);
        const newCall = t.callExpression(placeholderFunc, [
          path.node.left,
          path.node.right
        ]);
        path.replaceWith(newCall);
      }
    },
    
  });

  const { code: sketchCode } = generate(ast, {}, code);
  const outputDir = path.dirname(filePath);
  const inputFileName = path.basename(filePath, '.js');
  const outputFileName = `${inputFileName}_sketch.js`;
  const outputFilePath = path.join(outputDir, outputFileName);

  fs.writeFileSync(outputFilePath, sketchCode);
  console.log(`Sketch extracted to: ${outputFilePath}`);
}

// --- Main Execution ---
if (process.argv.length < 3 || process.argv.length > 4) {
  console.error('Usage: node extract_sketch.js <path_to_js_file> [probability]');
  process.exit(1);
}

const inputPath = process.argv[2];
const replaceProbability = process.argv.length === 4 ? parseFloat(process.argv[3]) : REPLACE_PROBABILITY_DEFAULT;

if (isNaN(replaceProbability) || replaceProbability < 0 || replaceProbability > 1) {
    console.error('Error: Probability must be a number between 0 and 1.');
    process.exit(1);
}

extractSketch(inputPath, replaceProbability);

