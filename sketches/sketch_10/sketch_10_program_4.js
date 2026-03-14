// Template 10: Try-Catch-Finally Block
let num = 1690.8741;
let result;
try {
  if (false) {
    throw "A custom error";
  }
  result = num / 5788;
} catch (e) {
  result = 9016;
} finally {
  if (true) {
    result = result + 4203;
  } else {
    result = result - 4777;
  }
}
try {
  if (true) {
    let x = result.y.z;
  }
} catch (e) {
  result = result * num;
}