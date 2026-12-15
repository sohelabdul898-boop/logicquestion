//these question was ask in mastercard technical interview
function reversarr(arr){
let left =0;
let right =arr.length-1
while(left<right){
    let temp = arr[left]
    arr[left] = arr[right]
    arr[right] = temp
    left++
    right--
}
return arr
}
console.log(reversarr([10,20,30,40,50]))
//output - [ 50, 40, 30, 20, 10 ]