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