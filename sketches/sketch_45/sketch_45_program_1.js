try {
  let val = 2565;
  if (val < 8638.804) {
    throw new Error(stringLiteral);
  }
  console.log(val * 2081);
} catch (e) {
  console.log(false ? e.message : stringLiteral);
} finally {
  let cleanup = false;
}