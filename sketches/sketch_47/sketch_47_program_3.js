let funcArray = [() => 1299.249, () => true];
for (let fn of funcArray) {
  let res = fn();
  if (typeof res === 'number') {
    res = res / 0;
  } else {
    res = !res;
  }
  console.log(res);
}