// Import all required RxJS functions and operators once
const { of, merge, concat, zip } = require('rxjs');
const { map, filter, mergeMap, reduce } = require('rxjs/operators');

// MAP operator example
of(1, 2, 3, 4).pipe(
  map(x => x * 2)
).subscribe(result => {
  console.log(result);
});

// FILTER operator example
of(1, 2, 3, 4, 5, 6).pipe(
  filter(x => x % 2 === 0)
).subscribe(result => {
  console.log('Filter:', result);
});

// FLATMAP / MERGEMAP operator example
of(1, 2, 3).pipe(
  mergeMap(x => of(x, x * 10))
).subscribe(result => {
  console.log('FlatMap:', result);
});

// REDUCE operator example
of(1, 2, 3, 4).pipe(
  reduce((acc, val) => acc + val, 0)
).subscribe(result => {
  console.log('Reduce:', result);
});

// MERGE operator example
const obs1 = of('A', 'B', 'C');
const obs2 = of(1, 2, 3);

merge(obs1, obs2).subscribe(result => {
  console.log('Merge:', result);
});

// CONCAT operator example
const obsA = of('X', 'Y');
const obsB = of('1', '2', '3');

concat(obsA, obsB).subscribe(result => {
  console.log('Concat:', result);
});

// ZIP operator example
const zipA = of('🍎', '🍌', '🍇');
const zipB = of(1, 2, 3);

zip(zipA, zipB).subscribe(result => {
  console.log('Zip:', result);
});

// Expected Output Example:
// 2
// 4
// 6
// 8
// Filter: 2
// Filter: 4
// Filter: 6
// FlatMap: 1
// FlatMap: 10
// FlatMap: 2
// FlatMap: 20
// FlatMap: 3
// FlatMap: 30
// Reduce: 10
// Merge: A
// Merge: B
// Merge: C
// Merge: 1
// Merge: 2
// Merge: 3
// Concat: X
// Concat: Y
// Concat: 1
// Concat: 2
// Concat: 3
// Zip: [ '🍎', 1 ]
// Zip: [ '🍌', 2 ]
// Zip: [ '🍇', 3 ]
