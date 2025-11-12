// let year = prompt('enter a year ');
// if(year == 2025 ){
//    alert( 'You are right!' )
// }


// let year = prompt('In which year was the ECMAScript-2015 specification published?', '');

// if (year < 2015) {
//   alert( 'Too early...' );
// } else if (year > 2015) {
//   alert( 'Too late' );
// } else {
//   alert( 'Exactly!' );
// }

//let age = prompt('enter a age ');  //ternary oprator
// let licensce  = age  >  18 ? alert("drive ") : alert("not drive");

// let message = (age < 10 ) ? 'hy' :  //? condtion 
// (age < 18 )? 'boy': 
//  (age > 50 ) ?'sir' :
//  'what a age ';

// alert(message);

// let i = 0 ; 
// while(i < 5){
//     alert(i);
//     i++;
// }

// let sum = 0;

// while (true) { // true for infinite loop

//   let value = +prompt("Enter a number", '');

//   if (!value) break; // (*)

//   sum += value;

// }
// alert( 'Sum: ' + sum );

// let username =' naveen'; 

// let msg = function() {
//   let username = "mehta" ;
//   let message = 'hello ' + username ;
//   alert(message);

// }

// message();
// msg();

// alert(username);

// function callback 
// function ask(question, yes, no) {
//   if (confirm(question)) yes()
//   else no();
// }

// function showOk() {
//   alert( "You agreed." );
// }

// function showCancel() {
//   alert( "You canceled the execution." );
// }

// // usage: functions showOk, showCancel are passed as arguments to ask
// ask("Do you agree?", showOk, showCancel);


// function ask(question , yes , no ){
//     if(confirm(question)) yes()
//         else no()

// }

// function showok(){
//     alert('yes ');
// }
// function showon(){
//     alert('no');
// }

// ask('do u have question ' , showok , showon);



//arrow function
// let ask = (question , yes , no ) => {
//     if (confirm(question))
//         yes();
//     else
//         no();
// }


// let showok = () => {
//     alert('yes bay');
// }


// let showno = () => {
//     alert('no bebes');
// }

// ask('ask question ' , showok , showno);

// let user =  {
//     name : 'naveeen' ,
//     age :  22
// };  

// let key = prompt("enter kesy " , "name");

// alert(user[key]);

// let fruit = prompt("Which fruit to buy?", "apple");

// let bag = {
//   [fruit]: 5, // the name of the property is taken from the variable fruit
// };

// alert( bag.apple ); // 5 if fruit="apple"


// for in loop 

// let data ={
//     name : 'naveen',
//     age : 23 ,
//     work : 'done',
//     project : 'no'
// };


// for(let key in data ){
//     alert(key)

//     alert(data[key])
// }


// comparision 
// let user ={
//     name : 'naveen' 
// }
 
// let admin = user;

// alert(user.name);

// admin.name = 'anuu' ;

// alert(admin.name);

// alert(user.name);


