console.log("Hello I am conditional tutorial")

// let age = 1;
// let grace = 2;

// age += grace
// console.log(age)
// console.log(age + grace)
// console.log(age - grace)
// console.log(age * grace)
// console.log(age / grace)
// console.log(age ** grace)
// console.log(age % grace)

/*
I am a 
multiline 
comment
*/

// if (age == 18) {
//     console.log("You can drive");
// }

// else if (age == 0) {
//     console.log("Are you kidding?")
// }

// else if (age == 1) {
//     console.log("Are you again kidding?")
// }

// else {
//     console.log("You cannot drive");
// }


// a = 6;
// b = 8;
// let c = a > b ? (a - b) : (b - a);

/*
translates to:
if(a>b){
    let c = a - b;
}
else {
    let c = a - b;
}
*/



// first question

// let a=21;

// if(a>=10&&a<=20)
// {
//     console.log("This person age is :15");
// }else{
//     console.log("The person age is above 20");

// }


//  second  question


// function checkDivsibility(num){
//     if(num%2==0 && num%3==0)
//     {
//         console.log("This number is divsibal  by tow and three");
//     }else{
//         console.log("This number is not divsiabl by two and three");
//     }
// }

// const numberToCheck=19;
// console.log(checkDivsibility(numberToCheck));


// This if condition is both condition will be true than enter a body
let num = 18;
if(num % 2 == 0 && num  % 3 == 0 ){

    console.log("This number is divsibal by 2 and 3");
}
else{
    console.log("This number is not divsibal by 2 and 3");
}


// This if condition is when any one condition is true than control will be enter in the body
var b = 13;
if (b % 2 == 0 || b % 3 == 0) {
    console.log("This number is divsibal  by tow and three");
} else {
    console.log("This number is not divsiabl by two and three");
}
