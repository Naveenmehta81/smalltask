// let map  = new Map();  // initilized

// map.set(1,'naveen');  // set 
// map.set(2,'yv');

// alert(map.get(1));  // get 


// use a object as a key 

// let nameobj = {
//     name : 'naveen'
// };

// let visitcountMap = new Map();

// visitcountMap.set(nameobj , 111);

// alert(visitcountMap.get(nameobj));


// let reciptMap = new Map(
//     [
//         ['sugar' , 200 ],
//         [ 'tea'  , 300],
//        [ 'adarak' , 400]

//     ]
// );


// for(let chai of reciptMap.keys()){
//     alert(chai);

// };

// for(let price of reciptMap.values()){
//     alert(price);
// };


// for(let makechai of reciptMap.entries()){
//     alert (makechai);
// }


// set 
    let set = new Set();

    let naveen = { name : 'metha' };
    let anu =  {name : 'sharma' };


    set.add(naveen);
    set.add(anu);
    set.add(naveen);


    alert(set.size);


    for(let user of set ){
        alert(user.name);

    }

    //task

    function unique(arr) {
   
}

let values = ["Hare", "Krishna", "Hare", "Krishna",
  "Krishna", "Krishna", "Hare", "Hare", ":-O"
];

alert( unique(values) ); 