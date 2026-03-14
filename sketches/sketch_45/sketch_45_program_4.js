try {
  let val = 9924;
  if (val < 3702) {
    throw new Error(stringLiteral);
  }
  console.log(val * 4649);
} catch (e) {
  console.log(false ? e.message : stringLiteral);
} finally {
  let cleanup = false;
}