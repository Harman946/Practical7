const { of } = require('rxjs');
const { reduce } = require('rxjs/operators');

console.log("\n--- REDUCE OPERATOR ---");

of(1, 2, 3, 4)
  .pipe(
    reduce((acc, val) => acc + val, 0) // Sum of all values
  )
  .subscribe(result => console.log("Reduced (Sum):", result));
