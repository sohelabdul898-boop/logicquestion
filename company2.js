// it was ask in nigero company js interview question
// we use two apprach 1 built in appraoch
let arr = [0, 10, 0, 20, 30, 0, 40]
let arr2 = arr.filter((num) => num !== 0)
let find = arr.filter((num) => num === 0)
let combine = [...arr2, ...find]
console.log(combine)

// second approch is two pointer aproch
function movezero(arr) {
    let index = 0
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] !== 0) {
            arr[index] = arr[i]
            index++
        }
    }
    while (index < arr.length) {
        arr[index] = 0
        index++;
    }
    return arr
}
console.log(movezero([0, 10, 0, 20, 30, 0, 40]))
//output -[10, 20, 30, 40, 0,  0,  0]


function mergedobj(obj1, obj2) {
    let result = {}
    for (let key in obj1) {
        result[key] = obj1[key]
    }
    for (let key in obj2) {
        if (result[key] === undefined) {
            result[key] = obj2[key]
        }
    }
    return result
}
const obj1 = {
    id: 1,
    name: "jhon"
}
const obj2 = {
    age: 25,
    name: "Adam"
}
console.log(mergedobj(obj1, obj2))
// output -{ id: 1, name: 'jhon', age: 25 }