// todo games js

// var number = Math.floor(Math.random()*10) +1;
// var guess =prompt("خمن الرقم من 1الي 10");
// if (number==guess ) {
//     alert("صح");
// }else if (number > guess) {
//     alert("رقم اكبر من المطلوب");
//     console.log("رقم اكبر من المطلوب");5

// }else{
//     alert("رقم اصغر من المطلوب")
//     console.log("رقم اصغر من المطلوب")
// }
alert("مرحبا في تحدي كرة القدم ");

var score = 0;

// todo السؤال الأول 
var q1 = prompt("مين النادي اللي فاز بدوري أبطال أوروبا 2022؟");
if (q1 === "ريال مدريد") {
    alert("صح");
    score++;
} else {
    alert("غلط");
}

// todo السؤال الثاني
var q2 = prompt("مين فاز بكأس العالم 2018؟");
if (q2 === "فرنسا") {
    alert("صح");
    score++;
} else {
    alert("غلط ");
}

// todo السؤال الثالث
var q3 = prompt("مين فاز بالكرة الذهبية 2007؟");
if (q3 === "كاكا") {
    alert("صح");
    score++;
} else {
    alert("غلط");
}

alert("نتيجتك: " + score + " من 3");