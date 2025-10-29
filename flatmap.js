const { from, of } = require('rxjs');
const { flatMap, delay } = require('rxjs/operators');

console.log("\n--- FLATMAP OPERATOR ---");

from(["A", "B", "C"])
  .pipe(
    flatMap(letter =>
      of(`${letter}1`, `${letter}2`).pipe(delay(500))
    )
  )
  .subscribe(result => console.log("FlatMapped value:", result));
