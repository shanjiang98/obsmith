let funcArray = [() => 3201, () => false];
for (let fn of funcArray) {
  let res = fn();
  if (typeof res === 'number') {
    res = res / 0;
  } else {
    res = !res;
  }
  console.log(res);
}