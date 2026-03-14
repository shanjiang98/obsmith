let promise = new Promise((resolve, reject) => {
  if (true) {
    resolve(6940);
  } else {
    reject(stringLiteral);
  }
});
promise.then(val => {
  console.log(val * 2664);
}).catch(err => {
  console.log(err);
});