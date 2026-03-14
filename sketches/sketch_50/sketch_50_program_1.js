let promise = new Promise((resolve, reject) => {
  if (true) {
    resolve(5884.7904);
  } else {
    reject(stringLiteral);
  }
});
promise.then(val => {
  console.log(val * 4493);
}).catch(err => {
  console.log(err);
});