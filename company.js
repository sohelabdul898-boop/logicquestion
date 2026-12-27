// this question was ask in hcl company interview
let arr = [1, 2, 2, 3, 1]
//first we use manual way

let store = []

for (let i of arr) {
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


//q2 merge two arr without using concat built in method
 function mergedarrys(arr1, arr2) {
     let result = []
    let index = 0
     for (let i = 0; i < arr1.length; i++) {
        result[index] = arr1[i]
        index++
    }
    for (let j = 0; j < arr2.length; j++) {
        result[index] = arr2[j]
        index++
    }
    return result;
}
console.log(mergedarrys([1, 2, 3],
   [4, 5, 6]));
// output -[ 1, 2, 3, 4, 5, 6 ]

 let arr1 = [1,2,3,4,5]
 let arr2 = [6,7,8,9]
 let group = arr1.concat(arr2)
 console.log(group)