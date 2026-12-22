// these question was ask in accenture
function palindrome(x) {
   if (x < 0) return false
   let num = x
   let reversed = 0;
   while (num > 0) {
      let digit = num % 10;
      reversed = (reversed * 10) + digit
      num = (num - digit) / 10
   }
   return x === reversed
}
console.log(palindrome(121))
// output - true

// 
function RomanInteger(s) {
   let RomanMap = {
      "I": 1,
      "V": 5,
      "X": 10,
      "L": 50,
      "C": 100,
      "D": 500,
      "M": 1000
   }
   let total =0
   for(let i =0;i<s.length;i++){
let current = RomanMap[s[i]]
let next = RomanMap[s[i+1]]
if (next && current < next) {
   total -=current
}else{
   total +=current
}
   }
   return total
}
console.log(RomanInteger("III"))
// output - 3