// this question was ask in hcl company interview
let arr = [1,2,2,3,1]
//first we use manual way

 let store = []

 for(let i of arr){
    if (!store.includes(i)) {
        store.push(i)
    }
}
 console.log(store)

// built in method
let result = [...new Set(arr)]
console.log(result)

//output
// [ 1, 2, 3 ]