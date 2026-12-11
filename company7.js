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