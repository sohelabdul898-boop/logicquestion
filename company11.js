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