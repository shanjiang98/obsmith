try {
  let val = 4605;
  if (val < 1819) {
    throw new Error(stringLiteral);
  }
  console.log(val * 7453);
} catch (e) {
  console.log(true ? e.message : stringLiteral);
} finally {
  let cleanup = true;
}