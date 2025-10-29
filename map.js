const { of } = require('rxjs');
const { map } = require('rxjs/operators');

console.log("\n--- MAP OPERATOR ---");

of(1, 2, 3, 4)
  .pipe(
    map(x => x * 10) // Multiply each number by 10
  )
  .subscribe(result => console.log("Mapped value:", result));
