// these question was ask in accenture
function palindrome(x){
if (x<0) return false
   let num =x
   let reversed = 0;
   while(num > 0){
let digit = num%10;
reversed = (reversed*10)+ digit
num = (num-digit) /10
   } 
return x === reversed
}
console.log(palindrome(121))
// output - true