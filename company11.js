// these question was ask in paypal company
function customfilter(arr, callback) {
    let result = []
    let index = 0;
    for (let i = 0; i < arr.length; i++) {
        if (callback(arr[i], i, arr)) {
            result[index] = arr[i]
            index++
        }
    }
    return result
}
const arrays = [10, 20, 30, 40, 50]
const results = customfilter(arrays,
    function (num) {
        return num >= 20
    }
)
console.log(results)
//output -[ 20, 30, 40, 50 ]


function CustomMap(arr, callback) {
    let result = []
    let index = 0

    for (let i = 0; i < arr.length; i++) {
        result[index] = callback(arr[i], i, arr)
        index++
    }
    return result
}
const number = [2, 3, 4, 5, 6]
const output = CustomMap(number,
    function (num) {
        return num * 2
    }
)
console.log(output)
//output - [ 4, 6, 8, 10, 12 ]