 // these question was asking in wipro
 //without freq method we use some built in method
 let str ="aabbbcde"
 let result = str.split("").find((char)=>{
   return str.indexOf(char) === str.lastIndexOf(char)
 })
// console.log(result)
// these we use frequency map method
function NonRepetingchar(str){
   let freq = {}
   for(let char of str){
      freq[char] = (freq[char] || 0) + 1
   }
   for(let char of str){
      if (freq[char] === 1) {
         return char;
      }
   }
   return null

}
console.log(NonRepetingchar("aabbbcde"))
//output - c