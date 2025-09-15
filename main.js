//------------------------chap 17-20----------------------------------------------------

//Q1
var array1 = [[], [], []];



//Q2

var array2 = [[0, 1, 2, 3], [1, 0, 1, 2], [2, 1, 0, 1]];
console.log(array2);




//Q3
for (var i = 1; i <= 10; i++) {
    console.log(i);
}



//Q4
var tableNumber = +prompt("Enter the number to show its multiplication table: ");
var lengthOfTable = +prompt("Enter the length of multiplication table: ");
console.log(`Multiplication Table: ${tableNumber}`);
console.log(`Length of Table: ${lengthOfTable}`);
for (var n = 1; n <= lengthOfTable; n++) {
    console.log(tableNumber + " " + "x" + " " + n + " " + "=" + " " + tableNumber * n);
}



//Q5

var fruits = ["apple", "banana", "mango", "orange", "strawberry"];
for (var a = 0; a < fruits.length; a++) {
    console.log(fruits[a]);
}
for (var b = 0; b < fruits.length; b++) {
    console.log(`Element at index ${b} is ${fruits[b]}`);
}




//Q10

var number = 5;
var multiples = [];
for (var c = 1; c <= 20; c++) {
    multiples.push(number * c);
}
console.log(multiples);




//Q9

var numberList = [24, 53, 78, 91, 12];
var smallestNumber = numberList[0];
for (var d = 0; d < numberList.length; d++) {
    if (numberList[d] < smallestNumber) {
        smallestNumber = numberList[d];
    }
}
console.log(smallestNumber);




//Q8

var numList = [24, 53, 78, 91, 12];
var largestNumber = numList[0];
for (var e = 0; e < numList.length; e++) {
    if (numList[e] > largestNumber) {
        largestNumber = numList[e];
    }
}
console.log(largestNumber);




//Q7

var bakeryItems = ["cake", "apple pie", "cookie", "chips", "patties"];
var searchItem = prompt("Enter the item you want: ").toLocaleLowerCase();
var flag = false;
for (var f = 0; f < bakeryItems.length; f++) {
    if (searchItem === bakeryItems[f]) {
        flag = true;
        console.log(`${bakeryItems[f]} is available at Index ${f} in our bakery`);
    }
}
if (flag === false) {
    console.log(`We are Sorry.${searchItem} is not available in our bakery`);
}




//Q6

var counting = [];
var reverseCounting = [];
var evenNumbers = [];
var oddNumbers = [];
var series = [];
for (var g = 1; g <= 20; g++) {
    counting.push(g);
}
console.log(`counting: ${counting}`);
for (var h = 10; h >= 1; h--) {
    reverseCounting.push(h);
}
console.log(`Reverse Counting: ${reverseCounting}`);
for (var j = 0; j <= 20; j++) {
    if (j % 2 == 0) {
        evenNumbers.push(j);
    }
}
console.log(`Even Numbers: ${evenNumbers}`);
for (var k = 0; k <= 20; k++) {
    if (k % 2 != 0) {
        oddNumbers.push(k);
    }
}
console.log(`Odd Numbers: ${oddNumbers}`);
for (var l = 1; l <= 20; l++) {
    if (l % 2 == 0) {
        series.push(l + "k");
    }
}
console.log(`Series: ${series}`);

