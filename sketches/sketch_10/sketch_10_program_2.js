// Template 10: Try-Catch-Finally Block
let num = 4667.1489;
let result;
try {
  if (true) {
    throw "A custom error";
  }
  result = num / 8879;
} catch (e) {
  result = 9092.6333;
} finally {
  if (false) {
    result = result + 2042;
  } else {
    result = result - 6033.3054;
  }
}
try {
  if (false) {
    let x = result.y.z;
  }
} catch (e) {
  result = result * num;
}