const fs = require('fs');
const path = require('path');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;
const generate = require('@babel/generator').default;
const t = require('@babel/types');

// --- Utility Functions ---
function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomElement(arr) {
    if (arr.length === 0) return undefined;
    return arr[getRandomInt(0, arr.length - 1)];
}

function getRandomNumber() {
  if (Math.random() > 0.5) {
    return parseFloat((Math.random() * 10000).toFixed(4));
  }
  return getRandomInt(0, 10000);
}

function getRandomBoolean() {
  return Math.random() >= 0.5;
}

// --- String-based pre-processor for invalid syntax ---
const placeholderFuncNames = ['arithmetic', 'logic', 'relation'];
const allOperators = ['+', '-', '*', '/', '%', '**', '&&', '||', '<', '>', '<=', '>=', '===', '!==', '==', '!=', '&', '|', '^', '<<', '>>', '>>>', '++', '--', '!', '~'];

function preprocessSketch(code) {
    let i = 0;
    while (i < code.length) {
        let madeChange = false;
        for (const name of placeholderFuncNames) {
            if (code.substring(i).startsWith(name + '(')) {
                const startIndex = i + name.length + 1;
                let parenDepth = 1;
                let endIndex = -1;

                for (let j = startIndex; j < code.length; j++) {
                    if (code[j] === '(') parenDepth++;
                    if (code[j] === ')') parenDepth--;
                    if (parenDepth === 0) {
                        endIndex = j;
                        break;
                    }
                }

                if (endIndex !== -1) {
                    const argsString = code.substring(startIndex, endIndex);
                    const args = [];
                    let currentArg = '';
                    let pDepth = 0;
                    for (let k = 0; k < argsString.length; k++) {
                        const char = argsString[k];
                        if (char === '(') pDepth++;
                        if (char === ')') pDepth--;
                        if (char === ',' && pDepth === 0) {
                            args.push(currentArg.trim());
                            currentArg = '';
                        } else {
                            currentArg += char;
                        }
                    }
                    args.push(currentArg.trim());

                    let changed = false;
                    const quotedArgs = args.map(arg => {
                        if (allOperators.includes(arg)) {
                            changed = true;
                            return "'" + arg + "'";
                        }
                        return arg;
                    });

                    if (changed) {
                        const newArgsString = quotedArgs.join(', ');
                        code = code.substring(0, startIndex) + newArgsString + code.substring(endIndex);
                        madeChange = true;
                    }
                }
                if (madeChange) break;
            }
        }
        if (madeChange) {
            i = 0; 
        } else {
            i++;
        }
    }
    return code;
}


function fillSketch(sketchPath, numToGenerate) {
  const sketchContent = fs.readFileSync(sketchPath, 'utf8');
  const outputDir = path.dirname(sketchPath);
  const sketchId = path.basename(outputDir);

  // --- Step 1: Pre-process the sketch to fix invalid syntax ---
  const syntacticallyValidSketch = preprocessSketch(sketchContent);

  // --- Step 2: Discover all possible references from the now-valid sketch ---
  const numberReferences = [];
  const booleanReferences = [];
  const initialAst = parser.parse(syntacticallyValidSketch, { sourceType: 'module' });

  traverse(initialAst, {
      VariableDeclarator(path) {
          const init = path.node.init;
          if (!init) return;

          if (t.isIdentifier(init, { name: 'numberLiteral' }) || t.isNumericLiteral(init)) {
              numberReferences.push(generate(path.node.id).code);
          } else if (t.isIdentifier(init, { name: 'booleanLiteral' }) || t.isBooleanLiteral(init)) {
              booleanReferences.push(generate(path.node.id).code);
          }
          else if (t.isArrayExpression(init)) {
              const arrayName = generate(path.node.id).code;
              init.elements.forEach((element, index) => {
                  if (!element) return;
                  if (t.isIdentifier(element, { name: 'numberLiteral' }) || t.isNumericLiteral(element)) {
                      numberReferences.push(`${arrayName}[${index}]`);
                  } else if (t.isIdentifier(element, { name: 'booleanLiteral' }) || t.isBooleanLiteral(element)) {
                      booleanReferences.push(`${arrayName}[${index}]`);
                  }
              });
          }
          else if (t.isObjectExpression(init)) {
              const objectName = generate(path.node.id).code;
              init.properties.forEach(prop => {
                  if (t.isObjectProperty(prop)) {
                      const propValue = prop.value;
                      const keyName = generate(prop.key).code;
                      const refString = prop.computed ? `${objectName}[${keyName}]` : `${objectName}.${keyName}`;
                      
                      if (t.isIdentifier(propValue, { name: 'numberLiteral' }) || t.isNumericLiteral(propValue)) {
                          numberReferences.push(refString);
                      } else if (t.isIdentifier(propValue, { name: 'booleanLiteral' }) || t.isBooleanLiteral(propValue)) {
                          booleanReferences.push(refString);
                      }
                  }
              });
          }
      },
      AssignmentExpression(path) {
          const right = path.node.right;
          if (t.isIdentifier(right, { name: 'numberLiteral' }) || t.isNumericLiteral(right)) {
              numberReferences.push(generate(path.node.left).code);
          } else if (t.isIdentifier(right, { name: 'booleanLiteral' }) || t.isBooleanLiteral(right)) {
              booleanReferences.push(generate(path.node.left).code);
          }
      }
  });
  
  const uniqueNumberRefs = [...new Set(numberReferences)];
  const uniqueBooleanRefs = [...new Set(booleanReferences)];

  // --- Step 3: Generate N unique programs ---
  for (let i = 1; i <= numToGenerate; i++) {
    const filledAst = parser.parse(syntacticallyValidSketch, { sourceType: 'module' });
    
    const unaryOperators = ['!', '~'];
    const updateOperators = ['++', '--'];
    const logicalOperators = ['&&', '||'];

    traverse(filledAst, {
        CallExpression(path) {
            const calleeName = path.node.callee.name;
            if (placeholderFuncNames.includes(calleeName)) {
                const args = path.node.arguments;
                let operators = args.slice(2).map(arg => arg.value);

                if (operators.length === 0) {
                    if (calleeName === 'arithmetic') {
                        operators = ['+', '-', '*', '/', '%', '**'];
                    } else if (calleeName === 'logic') {
                        operators = ['&&', '||'];
                    } else if (calleeName === 'relation') {
                        operators = ['<', '>', '<=', '>=', '===', '!==', '==', '!='];
                    }
                }

                const operator = getRandomElement(operators);

                const left = (args[0].name === 'numberReference' || args[0].name === 'booleanReference') 
                    ? parser.parseExpression(getRandomElement(args[0].name === 'numberReference' ? uniqueNumberRefs : uniqueBooleanRefs) || '0')
                    : args[0];

                let replacementNode;
                if (unaryOperators.includes(operator) || updateOperators.includes(operator)) {
                    replacementNode = updateOperators.includes(operator)
                        ? t.updateExpression(operator, left, Math.random() > 0.5)
                        : t.unaryExpression(operator, left);
                } else {
                    const right = (args[1].name === 'numberReference' || args[1].name === 'booleanReference')
                        ? parser.parseExpression(getRandomElement(args[1].name === 'numberReference' ? uniqueNumberRefs : uniqueBooleanRefs) || '0')
                        : args[1];
                    
                    if (operator === '**') {
                        replacementNode = t.callExpression(t.memberExpression(t.identifier('Math'), t.identifier('pow')), [left, right]);
                    } else if (logicalOperators.includes(operator)) {
                        replacementNode = t.logicalExpression(operator, left, right);
                    } else {
                        replacementNode = t.binaryExpression(operator, left, right);
                    }
                }
                path.replaceWith(replacementNode);
            }
        },
        Identifier(path) {
            if (path.node.name === 'numberLiteral') {
                path.replaceWith(t.numericLiteral(getRandomNumber()));
            } else if (path.node.name === 'booleanLiteral') {
                path.replaceWith(t.booleanLiteral(getRandomBoolean()));
            } else if (path.node.name === 'numberReference') {
                const refString = getRandomElement(uniqueNumberRefs) || String(getRandomNumber());
                path.replaceWith(parser.parseExpression(refString));
            } else if (path.node.name === 'booleanReference') {
                const refString = getRandomElement(uniqueBooleanRefs) || String(getRandomBoolean());
                path.replaceWith(parser.parseExpression(refString));
            }
        }
    });

    let { code: filledContent } = generate(filledAst);
    if (filledContent.includes('setTimeout')) {
      const pseudoSetTimeout = `
// --- Injected for determinism ---
const __timeout_logs = [];
function pseudoSetTimeout(callback, delay) {
  __timeout_logs.push(delay);
  callback();
}
// --- End of injection ---
`;
      filledContent = pseudoSetTimeout + filledContent.replace(/setTimeout/g, 'pseudoSetTimeout');
      filledContent += "\nconsole.log(\"Timeout delays:\", ...__timeout_logs);";
    }

    const outputFileName = `${sketchId}_program_${i}.js`;
    const outputFilePath = path.join(outputDir, outputFileName);
    fs.writeFileSync(outputFilePath, filledContent);
    console.log(`Generated: ${outputFilePath}`);
  }
}

// --- Main Execution ---
if (process.argv.length !== 4) {
  console.error('Usage: node fill_sketch.js <sketch_path> <number_to_generate>');
  process.exit(1);
}
const sketchPath = process.argv[2];
const numToGenerate = parseInt(process.argv[3], 10);
if (isNaN(numToGenerate) || numToGenerate <= 0) {
  console.error('Error: Number to generate must be a positive integer.');
  process.exit(1);
}
if (!fs.existsSync(sketchPath)) {
  console.error(`Error: sketch file not found at ${sketchPath}`);
  process.exit(1);
}

fillSketch(sketchPath, numToGenerate);
