/** Problem 06 :  (Current Salary )  */
var experience = 3;
var startingSalary = 15000;

var growthrate = 5;

var growthforcalc= growthrate/100;

var growth = 1+growthforcalc;

var powerresult = 1;

for (var i =1; i<=experience;i++){
    powerresult = powerresult * growth;
}

var currentSalary = startingSalary*powerresult;

currentSalary =Math.round(currentSalary * 100)/100;

console.log(currentSalary);


//write your code here