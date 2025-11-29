
// name();
// function name() {
//     console.log('I am web developer');
    
// }


// ,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,

//   let all = function () {
//     console.log('I am graphic designer');
   
// }
// all();

// ,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,

// array function

// let one = () => {
//     console.log('i am digital marketer')
    
// }

// one();



// function sheikh() {
//     console.log('I am graphic designer');
    
// }
// sheikh();

// ,,,,,,,,,,,,,,,

// let one = () => {
   
//     return 'i am digital marketer';
// }

// console.log(one());
// ,,,,,,,,,,,,,,,,,,

// let one = () =>  'i am digital marketer';
   
// console.log(one());


// let one = () => 23 ;
   
// console.log(one());

// setTimeout(() => {
//     console.log('my from is dhaka');
    
// }, 2000);

// let time = 100;

// setInterval(() => {
//     document.write(time++);
    
// }, 1000)

// let time = 100;

// setInterval(() => {
//   console.log(time++);
    
// }, 1000)
// ,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,

// let a1 = ((callback) => {
//     console.log('my from bangladesh');
//     callback()
// })


// let a2 = ((callback2) => {
//     setTimeout(() => {
//     console.log('my from is dhaka');
//     callback2()
// }, 2000);
// })

// let a3 = (() => {
//     console.log('my from dhaka-2');
    
// })


// // a1();
// // a2();
// // a3();

// a1(() => {
//     a2(() => {
//         a3();
//     });
// });
// ,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,

// promise section

// let all = 100;

// let p1 = new Promise((resolve, reject) => {
//     if (all => 100) {
       
        
//         resolve();
//     } else {
//         reject();
//     }
// })

// console.log(p1);


// let ali = 10;

// let pm = (() => {
//     return new Promise((resolve) => {
//         console.log('I am professional web developer');
//         resolve();
//     })
// })

// pm();


// ,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,

// let test = 100;

// let a = () => {
//     return new Promise((resolve) => {
//         console.log('I am professional web developer');
//         resolve();
//     })
// }




// let b = () => {
//     return new Promise((resolve) => {
//       setTimeout(() => {
//      console.log('I am professional web site');
//         resolve();
//       },1000);
//     })
// }




// let c = () => {
//     return new Promise((resolve) => {
//         console.log('I am professional digital marketer');
//         resolve();
//     })
// }

// run way 1

// a().then(() => {
//      b().then(() => {
//    c();
//     })
// })

//  run way 2

// a()
// .then(() => b())
// .then(() => c());




let a = async () => {
    return new Promise((resolve) => {
        console.log('I am professional web developer');
        resolve();
    })
}




let b = async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
     console.log('I am professional web site');
        resolve();
      },1000);
    })
}




let c = async () => {
    return new Promise((resolve) => {
        console.log('I am professional digital marketer');
        resolve();
    })
}

let aNfo = async () => {
    try {

         await a()
         await b()
         await c()
    } catch (error) {
      console.log(error);
       
    }
}

// aNfo();

fetch('https://jsonplaceholder.typicode.com/posts')
.then ((res) => res.json())    
.then((time) => {
    console.log(time);
    
})
// console.log(info);
