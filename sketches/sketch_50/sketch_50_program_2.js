let promise = new Promise((resolve, reject) => {
  if (true) {
    resolve(6864.8957);
  } else {
    reject(stringLiteral);
  }
});
promise.then(val => {
  console.log(val * 5598.1203);
}).catch(err => {
  console.log(err);
});