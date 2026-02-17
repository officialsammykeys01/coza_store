// Loop

let start = 1;
let end = 100;
if(start < end) {
    console.log(start);
    start++;

}
// ideal for loop 
for (let start = 1; start <= end; start++){
    console.log(start);
}

let word ="INTERNATIONAL";
console.log(word[6]); // A
console.log(word[9]); // O
console.log(word[14]); // undefined

for ( let index = 0; index < word.length; index++ ) {
    console.log(word[0]);

}
 
// Array
//  - storage system for different types of data/value
// - it can store different data types
// - values stored inside an array are represented with index
// - we can actually add and remove data from an array
// - we can define array using a square bracket []