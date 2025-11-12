// let arr[] ;      // empty array 

let fruits = ['apple', 'oragane' , 'banna'];

// alert(fruits[0]);


// alert(fruits.length);

// alert(fruits[fruits.length - 1 ]);

// // short form 
// alert(fruits.at(-1));
// alert(fruits.at(-2));

// using push , pop 

// fruits.push('grapes');
// alert(fruits);

// fruits.pop('orange');
// salert(fruits);
// fruits.pop(fruits[2]);
// alert(fruits);

//  shift unshift  starting to add and remove 

// // traverse 
// for(let i = 0 ; i < fruits.length; i++){
//     alert(fruits[i]);
// }

// 2 for of 
// for(let fruit of fruits){
//     alert(fruit);
// }

// // 2 dimension array 
// let arr = [
//     [1,2],
//     [3,4]
// ];

// console.log(arr[1][1]);


// // splice
// let text = ['i' , 'code ', 'js'];
// alert(text);

// text.splice(1,1);
// alert(text);

// text.splice(0,1,'you','code');
// alert(text);


// ["Bilbo", "Gandalf", "Nazgul"].forEach(alert);

// let arr = [5, 3, 8, 1];

// function filterRange(arr, a, b) {
//     return arr.filter(item =>  (item >= a && item <= b));
// };

// let filtered = filterRange(arr, 3 , 5 );

// alert( filtered ); // 3,1 (matching values)

// alert( arr ); // 5,3,8,1 (not modified)


// alert(arr.sort((a,b) => a-b));