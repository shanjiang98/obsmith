let promise = new Promise((resolve, reject) => {
  if (true) {
    resolve(7208.2109);
  } else {
    reject(stringLiteral);
  }
});
promise.then(val => {
  console.log(val * 4021);
}).catch(err => {
  console.log(err);
});