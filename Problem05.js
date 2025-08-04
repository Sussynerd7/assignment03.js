/** Problem 05 - ( PH Email Generator )  */
var student = {
    name: "jhankarsir",
    roll: 1014,
    department: "cse"
};

var EmailUsername = student.name +student.roll +student.department;

var Email = EmailUsername +"@ph.ac.bd"
console.log(Email);
//write your code here
