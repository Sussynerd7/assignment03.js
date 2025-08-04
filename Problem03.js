/** Problem -03 ( Medicine Planner ) */

var lastDay = 11 ;

var Today =5;

if(Today<=lastDay)
    for(var i=1;i<=Today;i++){
if(i===3||i===6||i===9){
    console.log(i+" - medicine")
} else{
    console.log(i+" - rest");
}
    }
    //write your code here