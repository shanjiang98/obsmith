let funcArray = [() => 4270, () => true];
for (let fn of funcArray) {
  let res = fn();
  if (typeof res === 'number') {
    res = res / 0;
  } else {
    res = !res;
  }
  console.log(res);
}