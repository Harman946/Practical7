const { of, concat } = require('rxjs');

console.log("\n--- CONCAT OPERATOR ---");

const first = of("X1", "X2");
const second = of("Y1", "Y2");

concat(first, second)
  .subscribe(result => console.log("Concatenated value:", result));
