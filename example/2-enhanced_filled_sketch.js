try {
  let x = 10;
  let y = 20;
  let text = "x * y";
  console.log(x);
  console.log(text);
  let result = eval(text);
  console.log(result + x);
  console.log(text + x);

  // Expect Output(Original):
  // 10
  // x * y
  // 210
  // x * y10

  // javascript-obfuscator Output(Correct):
  // 10
  // x * y
  // 210
  // x * y10

  // js-confuser Output(Bug):
  // 10
  // x * y
  // undefined: 1
  // x * y
  // ^    
  // 
  // ReferenceError: x is not defined
  // ...
  console.log("--- GLOBAL CHECKSUM ---", "x:", x, "y:", y, "text:", text, "result:", result);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
}