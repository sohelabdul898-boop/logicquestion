//these question was ask in tcs
//it was done through built in method
let obj = { a: 1, b: 2, }
let result = Object.entries(obj)
console.log(result)
//it was done through logic
let res = []
for (let key in obj) {
    res.push([key, obj[key]])
}
console.log(res)

// output -[ [ 'a', 1 ], [ 'b', 2 ] ]

let arr =[1,2,3,4,5]
let k =2
let result1  = arr.slice(k).concat(arr.slice(0,k))
console.log(result1)
//output - [ 3, 4, 5, 1, 2 ]