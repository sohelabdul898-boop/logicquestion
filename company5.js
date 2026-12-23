//these question are asked in infosys
//we done through built in method 
let arr = ["a", "b", "a", "c", "b", "a"]
let result = arr.reduce((acc, value) => {
    acc[value] = (acc[value] || 0) + 1
    return acc
}, {})
console.log(result)

//solve through own logic
let fre = {}
for (let i of arr) {
    if (fre[i]) {
        fre[i]++
    } else {
        fre[i] = 1
    }
}
console.log(fre)
//output - { a: 3, b: 2, c: 1 }



// second largest element
function secondLargestElement(arr) {
    let largest = arr[0]
    let secondlargest = -Infinity
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > largest) {
            secondlargest = largest;
            largest = arr[i]
        }
        else if (arr[i] > secondlargest && arr[i] !== largest) {
            secondlargest = arr[i]
        }
    }

    return secondlargest;

}
console.log(secondLargestElement(
    [10, 45, 2, 78, 34]
)
)
//output - 45


//we use two pointer approch
function StringPalindrome(string){
let left =0;
let right = string.length-1;
while(left<right){
if (string[left] !== string[right]) {
    return false
    left++;
    right--
}
return true
}
 }
 console.log(StringPalindrome("madam"))

 //output-true

 function isValid(str){
    let arr =[]
let sybol ={
   "]":"[",
   ")":"(",
   "}":"{"
}
for(let char of str){
   if (char === "[" || char === "{" ||char === "(") {
    arr.push(char)
   }else{
    const last = arr.pop()
    if (last !== sybol[char]) {
        return false
    }
   }
}
return arr.length === 0
 }
 console.log(isValid("{[()]}"))// true
 console.log(isValid("{[(])}"))// false