import { of, from, merge, zip } from "rxjs";
import { map, filter, mergeMap, reduce, concatAll } from "rxjs/operators";

// Stream of numbers
const numbers$ = from([1, 2, 3, 4, 5]);

// 1️⃣ MAP
console.log("MAP:");
numbers$
  .pipe(map(n => n * 2))
  .subscribe(v => console.log(v));

// 2️⃣ FILTER
console.log("\nFILTER (Even Numbers):");
numbers$
  .pipe(filter(n => n % 2 === 0))
  .subscribe(v => console.log(v));

// 3️⃣ FLATMAP (mergeMap)
console.log("\nFLATMAP (Expanding each number):");
numbers$
  .pipe(mergeMap(n => of(n, n * 10)))
  .subscribe(v => console.log(v));

// 4️⃣ REDUCE
console.log("\nREDUCE (Sum of numbers):");
numbers$
  .pipe(reduce((a, b) => a + b))
  .subscribe(v => console.log(v));

// 5️⃣ MERGE
console.log("\nMERGE:");
const s1$ = of(1, 3, 5);
const s2$ = of(2, 4, 6);
merge(s1$, s2$).subscribe(v => console.log(v));

// 6️⃣ ZIP
console.log("\nZIP:");
const letters$ = of("A", "B", "C");
zip(numbers$, letters$).subscribe(([n, l]) => console.log(n + " - " + l));

// 7️⃣ CONCAT (concatAll)
console.log("\nCONCAT:");
of(s1$, s2$)
  .pipe(concatAll())
  .subscribe(v => console.log(v));
