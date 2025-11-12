// function pow(x,n){
//     let result = 1 ; 
//     for(let i = 0 ; i < n ; i++){
//         result *=  x ; 
//     }
//     return  result ;
// };


// alert(pow(2,3));


// recursion 
// function pow(x, n){
//     if(n == 1 ){
//         return x ;
//     }else{
//         return x * pow(x , n- 1);
//     }
// }

// alert(pow(2,6));

// function sumTo(n) { 
//     let sum = 0 ;
//     for (let i = 1 ; i <= n ; i++){
//         sum = sum + i ; 
//     }
//     return sum ;
//  };

// alert( sumTo(100) ); // 5050


function sumTo(n) {
    
  if (n == 1){
     return 1;
  } else{
     return  n + sumTo(n - 1);
}
 }
  

alert( sumTo(100) );