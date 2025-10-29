const { of, merge } = require('rxjs');
const { delay } = require('rxjs/operators');

console.log("\n--- MERGE OPERATOR ---");

const stream1 = of("A1", "A2").pipe(delay(1000));
const stream2 = of("B1", "B2").pipe(delay(500));

merge(stream1, stream2)
  .subscribe(result => console.log("Merged value:", result));
