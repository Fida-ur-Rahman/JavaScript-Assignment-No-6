/*Get user to input a number using prompt ("Enter a number:").Check if a number is multible of 5 or not.*/
let num = prompt("Enter a number:");
if (num % 5 === 0){
    console.log(num, "Number is Multiple of 5")
}
else{
    console.log(num, "Number is Not multiple of 5")
}