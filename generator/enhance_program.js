const fs = require('fs');
const path = require('path');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;
const generate = require('@babel/generator').default;
const t = require('@babel/types');

// Helper to create a console.log expression
const createConsoleLog = (args) => {
  return t.expressionStatement(
    t.callExpression(
      t.memberExpression(t.identifier('console'), t.identifier('log')),
      args
    )
  );
};

// Helper to get all variables in scope for checksum, with TDZ and catch-param safety.
const getSafeScopeVariables = (blockPath) => {
  const scope = blockPath.scope;
  const allBindings = scope.getAllBindings();
  const blockStartPos = blockPath.node.start;

  const safeVariableNames = [];
  for (const varName in allBindings) {
    const binding = allBindings[varName];
    // A binding is safe if it's from the current scope (and the log is at the end),
    // or if it's from a parent scope and its declaration appears before the current block.
    if (binding.scope === scope || (binding.path.node && binding.path.node.start < blockStartPos)) {
      safeVariableNames.push(varName);
    }
  }

  const logArgs = [];
  safeVariableNames.forEach(varName => {
    logArgs.push(t.stringLiteral(varName + ':'));
    
    // Check if the variable is a function. If so, log its name as a string.
    // Otherwise, log the variable's value.
    const isFunction = t.conditionalExpression(
      t.binaryExpression('===', t.unaryExpression('typeof', t.identifier(varName)), t.stringLiteral('function')),
      t.stringLiteral('Function:' + varName), // Stable string for functions
      t.identifier(varName) // The actual value for everything else
    );
    logArgs.push(isFunction);
  });
  return logArgs;
};


function enhanceProgram(filePath) {
  if (!fs.existsSync(filePath)) {
    console.error(`Error: File not found at ${filePath}`);
    process.exit(1);
  }

  const code = fs.readFileSync(filePath, 'utf8');
  const ast = parser.parse(code, { sourceType: 'module' });

  traverse(ast, {
    // 1. Function I/O Wrapping
    'FunctionDeclaration|FunctionExpression|ArrowFunctionExpression'(path) {
      if (path.node.isEnhanced) return;
      path.node.isEnhanced = true;

      const functionName = path.node.id ? path.node.id.name : 'anonymous';
      
      // Correctly handle complex parameter types (default values, rest parameters)
      const paramsForLog = path.node.params.map(p => {
          if (t.isAssignmentPattern(p)) {
              return p.left; // Use the identifier, e.g., 'a' from 'a = 10'
          }
          if (t.isRestElement(p)) {
              return p.argument; // Use the identifier, e.g., 'rest' from '...rest'
          }
          return p;
      });

      // Log function entry
      const entryLog = createConsoleLog([
        t.stringLiteral(`=> Entering function: ${functionName}`),
        t.stringLiteral('Arguments:'),
        ...paramsForLog
      ]);

      // Ensure body is a block statement
      if (!path.get('body').isBlockStatement()) {
        const bodyNode = path.node.body;
        path.get('body').replaceWith(t.blockStatement([t.returnStatement(bodyNode)]));
      }

      // Log return values
      path.get('body').traverse({
        ReturnStatement(returnPath) {
          if (returnPath.node.isEnhanced) return;
          returnPath.node.isEnhanced = true;
          const exitLog = createConsoleLog([
            t.stringLiteral(`<= Exiting function: ${functionName} with return value:`),
            returnPath.node.argument || t.identifier('undefined')
          ]);
          returnPath.insertBefore(exitLog);
        }
      });
      
      // Add entry log to the now-guaranteed-to-exist block statement body
      path.get('body').unshiftContainer('body', entryLog);
    },

    // 2. Execution Path Tracing & Checksums
    BlockStatement(path) {
      if (path.node.isEnhanced || !path.node.loc) return;
      path.node.isEnhanced = true;

      const blockId = `Block@${path.node.loc.start.line}:${path.node.loc.start.column}`;

      // Log block entry
      path.node.body.unshift(createConsoleLog([t.stringLiteral(`-> Entering ${blockId}`)]));

      // Log checksum before exit
      const checksumArgs = getSafeScopeVariables(path);
      if (checksumArgs.length > 0) {
        path.node.body.push(createConsoleLog([t.stringLiteral(`--- Checksum for ${blockId} ---`), ...checksumArgs]));
      }
      
      // Log block exit
      path.node.body.push(createConsoleLog([t.stringLiteral(`<- Exiting ${blockId}`)]));
    },

    // 3. Verify Caught Exceptions
    CatchClause(path) {
      const errorIdentifier = path.node.param;
      if (errorIdentifier) {
        const structuredErrorLog = createConsoleLog([
            t.stringLiteral('!!! LOCAL ERROR CAUGHT !!!'),
            t.stringLiteral('Error Name:'),
            t.memberExpression(errorIdentifier, t.identifier('name')),
            t.stringLiteral('Error Message:'),
            t.memberExpression(errorIdentifier, t.identifier('message'))
        ]);
        path.get('body').unshiftContainer('body', structuredErrorLog);
      }
    },

    // 4. Global Error Boundary
    Program: {
      exit(path) {
        const body = path.node.body;
        // The final global checksum is safe because it's at the very end.
        const globalChecksumArgs = getSafeScopeVariables(path);
        const globalChecksum = createConsoleLog([
            t.stringLiteral('--- GLOBAL CHECKSUM ---'),
            ...globalChecksumArgs
        ]);

        const tryStatement = t.tryStatement(
          t.blockStatement([...body, globalChecksum]),
          t.catchClause(
            t.identifier('e'),
            t.blockStatement([
              createConsoleLog([
                t.stringLiteral('!!! GLOBAL ERROR CAUGHT !!!'),
                t.stringLiteral('Error Name:'),
                t.memberExpression(t.identifier('e'), t.identifier('name')),
                t.stringLiteral('Error Message:'),
                t.memberExpression(t.identifier('e'), t.identifier('message'))
              ]),
              // Ensure the process exits with an error code after catching a global error.
              t.expressionStatement(
                t.callExpression(
                  t.memberExpression(t.identifier('process'), t.identifier('exit')),
                  [t.numericLiteral(1)]
                )
              )
            ])
          )
        );
        path.node.body = [tryStatement];
      }
    }
  });

  const { code: enhancedCode } = generate(ast, {}, code);
  const outputDir = path.dirname(filePath);
  const inputFileName = path.basename(filePath);
  const outputFileName = `enhanced_${inputFileName}`;
  const outputFilePath = path.join(outputDir, outputFileName);

  fs.writeFileSync(outputFilePath, enhancedCode);
  console.log(`Enhanced program written to: ${outputFilePath}`);
}

if (process.argv.length !== 3) {
  console.error('Usage: node enhance_program.js <path_to_js_file>');
  process.exit(1);
}

const inputPath = process.argv[2];
enhanceProgram(inputPath);
