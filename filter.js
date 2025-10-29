const { of } = require('rxjs');
const { filter } = require('rxjs/operators');

console.log("\n--- FILTER OPERATOR ---");

of(5, 10, 15, 20)
  .pipe(
    filter(x => x > 10) // Allow only values greater than 10
  )
  .subscribe(result => console.log("Filtered value:", result));
