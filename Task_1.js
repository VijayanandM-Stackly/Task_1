
// 1. Variables – Student Details

const studentName = "Vijay";
let age = 25;
var course = "JavaScript";
var mark = "95%";

console.log(studentName);
console.log(age);
console.log(course);
console.log(mark);



// 2. User Input

let userName = prompt("Enter your name:");
let userAge = prompt("Enter your age:");

console.log(userName);
alert(userAge);



// 3. Data Types

let strVal = "Hello World";
let numVal = 42;
let boolVal = true;
let undefVal = undefined;
let nullVal = null;

console.log(strVal, typeof strVal);
console.log(numVal, typeof numVal);
console.log(boolVal, typeof boolVal);
console.log(undefVal, typeof undefVal);
console.log(nullVal, typeof nullVal); // Note: returns "object" due to JS legacy behavior



// 4. Array – Shopping List

let shoppingList = ["Shirt", "Pant", "Shoes", "Watch", "Bag", "Cap"];

console.log("First product:", shoppingList[0]);
console.log("Third product:", shoppingList[2]);
console.log("Last product:", shoppingList[shoppingList.length - 1]);
console.log("Complete array:", shoppingList);



// 5. Object – Employee Details

let employee = {
  name: "Vijay",
  age: 25,
  role: "Front End Developer",
  salary: 50000
};

console.log("Name:", employee.name);
console.log("Age:", employee.age);
console.log("Role:", employee.role);
console.log("Salary:", employee.salary);



// 6. Arithmetic Operator – Bill Calculator

let productPrice = 500;
let quantity = 3;
let discount = 100;

let totalPrice = productPrice * quantity;     // Multiplication: 1500
let finalAmount = totalPrice - discount;      // Subtraction: 1400
let pricePerItemAfterDiscount = finalAmount / quantity; // Division: 466.67
let taxAdded = finalAmount + 50;              // Addition: 1450

console.log("Total Price: ₹" + totalPrice);
console.log("Discount Applied: ₹" + discount);
console.log("Final Amount: ₹" + finalAmount);



// 7. Comparison Operators

console.log(25 > 20);       // true
console.log(15 < 10);       // false
console.log(50 == "50");    // true (loose equality - coerces string to number)
console.log(50 === "50");   // false (strict equality - checks type and value)
console.log(100 != "100");  // false (values match after coercion)
console.log(100 !== "100"); // true (types differ)



// 8. Logical Operators (Step-by-Step Breakdown)

// 1. (true && true) || false 
console.log(10 > 5 && 20 > 15 || 5 > 10); // true

// 2. false || (true && true)
console.log(10 < 5 || 20 >= 20 && 5 == "5"); // true

// 3. false || (true && false) 
console.log(15 === "15" || 10 > 5 && 8 < 3); // false

// 4. (true && true) || false 
console.log(20 >= 20 && 5 !== "5" || 10 < 5); // true

// 5. false || (true && true) 
console.log(25 < 20 || 30 == "30" && 10 >= 10); // true



// 9. Ternary Operator – Login

let passwordCorrect = true;
let loginStatus = passwordCorrect ? "Login successful" : "Invalid password";
console.log(loginStatus);



// 10. Type Casting – Marks

let mark1 = "80";
let mark2 = "70";

let convertedMark1 = Number(mark1);
let convertedMark2 = Number(mark2);
let totalMarks = convertedMark1 + convertedMark2;

console.log("Total:", totalMarks); // 150



// 11. Voting Eligibility

let voterAge = 20;

if (voterAge >= 18) {
  console.log("You can vote");
} else {
  console.log("You cannot vote");
}



// 12. Student Grade

let score = 82;

if (score < 0 || score > 100) {
  console.log("Invalid Mark");
} else if (score >= 90) {
  console.log("A Grade");
} else if (score >= 75) {
  console.log("B Grade");
} else if (score >= 50) {
  console.log("C Grade");
} else {
  console.log("Fail");
}



// 13. Time Greeting

let time = 15;

if (time >= 1 && time <= 6) {
  console.log("Early Morning");
} else if (time >= 7 && time <= 12) {
  console.log("Good Morning");
} else if (time >= 13 && time <= 15) {
  console.log("Good Afternoon");
} else if (time >= 16 && time <= 19) {
  console.log("Good Evening");
} else if (time >= 20 && time <= 24) {
  console.log("Good Night");
} else {
  console.log("Invalid Time");
}



// 14. Nested If – Job Eligibility

let candidateAge = 22;
let candidateHeight = 172; // in cm
let candidateWeight = 68;  // in kg

if (candidateAge >= 21) {
  if (candidateHeight >= 170) {
    if (candidateWeight >= 70) {
      console.log("Eligible for the job");
    } else {
      console.log("Not eligible: Weight is below 70 kg");
    }
  } else {
    console.log("Not eligible: Height is below 170 cm");
  }
} else {
  console.log("Not eligible: Age is below 21");
}



// 15. Switch – Traffic Light

let trafficLight = "green";

switch (trafficLight) {
  case "red":
    console.log("Stop the vehicle");
    break;
  case "yellow":
    console.log("Get ready");
    break;
  case "green":
    console.log("Go");
    break;
  default:
    console.log("Invalid traffic light");
}