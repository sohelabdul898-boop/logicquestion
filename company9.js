//these question was ask in paytm
function commonelement(arr1, arr2) {
    let result = []
    let index = 0
    for (let i = 0; i < arr1.length; i++) {
        for (let j = 0; j < arr2.length; j++) {
            if (arr1[i] === arr2[j]) {
                result[index] = arr1[i]
                index++
                break
            }
        }
    }
    return result
}
console.log(commonelement(
    [1, 3, 4, 5], [2, 3, 4, 5]
)
)
//output - [ 3, 4, 5 ]


function deepclone(obj){
if ( typeof obj !=="object" || obj === null) {
    return obj
}
let clone={}
for(let key in obj){
clone[key] = deepclone(obj[key])
}
return clone
}
const user ={
    id:1,
name:"jhon",
address:{
    city:"delhi",
    pin:110001
}
}
const copiedUser = deepclone(user)
console.log(copiedUser)
//output -{ id: 1, name: 'jhon', address: { city: 'delhi', pin: 110001 }  

function bublesort(arr){
for(let i =0;i< arr.length-1;i++){
    for(let j=0;j<arr.length-1-i;j++){
        if (arr[j] > arr[j+1]) {
           let temp = arr[j]
           arr[j] = arr[j+1] 
           arr[j+1] =temp
        }
    }
}
return arr
}
console.log(bublesort([5,3,4,1,7,9]))