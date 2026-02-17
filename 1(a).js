// Array Destructuring

let numbers = [10, 20, 30];

let [a, b, c] = numbers;

console.log(a); 
console.log(b); 
console.log(c); 

//skipping values

let colors = ["red", "green", "blue"];

let [first, , third] = colors;

console.log(first);
console.log(third);

// default values

let nums = [1];

let [x, y = 5] = nums;

console.log(x); 
console.log(y); 


