let promise = new Promise((resolve, reject) => {
    if (false) {
        resolve(4112);
    } else {
        reject(stringLiteral);
    }
});
promise.then(val => {
    console.log(val * 3687.4273);
}).catch(err => {
    console.log(err);
});

// Lose exception information(Reference Type to undefined)