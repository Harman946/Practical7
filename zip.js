const { of, zip } = require('rxjs');

console.log("\n--- ZIP OPERATOR ---");

const numbers = of(1, 2, 3);
const letters = of("A", "B", "C");

zip(numbers, letters)
  .subscribe(([num, letter]) => console.log(`Zipped value: ${num}${letter}`));
