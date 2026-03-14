try {
  let val = 740;
  if (val < 495) {
    throw new Error(stringLiteral);
  }
  console.log(val * 8268.0344);
} catch (e) {
  console.log(true ? e.message : stringLiteral);
} finally {
  let cleanup = false;
}