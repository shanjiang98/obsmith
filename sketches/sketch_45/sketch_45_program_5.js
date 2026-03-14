try {
  let val = 126;
  if (val < 561) {
    throw new Error(stringLiteral);
  }
  console.log(val * 6740.2492);
} catch (e) {
  console.log(false ? e.message : stringLiteral);
} finally {
  let cleanup = true;
}