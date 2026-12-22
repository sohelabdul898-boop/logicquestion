// these question was ask in uber
function majorityelment(arr) {
    let candidate = null;
    let count = 0
    for (let i of arr) {
        if (count === 0) {
            candidate = i
        }
        if (i === candidate) {
            count++
        }
        else {
            count--
        }
    }
    return candidate

}
console.log(majorityelment
    (
        [2, 2, 2, 1, 1, 1, 2]
    )
)
//output -2
//it is throw pure logic
function commonElement(arr1, arr2, arr3) {
    let result = [];
    let index = 0;
    let found = false
    for (let i = 0; i < arr1.length; i++) {
        let isfoundsecond = false;
        let isfoundthird = false
        for (let j = 0; j < arr2.length; j++) {
            if (arr1[i] === arr2[j]) {
                isfoundsecond = true;
                break
            }
        }
        if (isfoundsecond) {
            for (let k = 0; k < arr3.length; k++) {
                if (arr1[i] === arr3[k]) {
                    isfoundthird = true
                    break
                }
            }
        }
        if (isfoundsecond && isfoundthird) {
            result[index] = arr1[i]
            index++
        }
    }
    return result
}
console.log(commonElement(
    [1, 2, 3, 4, 5],
    [2, 3, 5, 7],
    [3, 5, 8, 9]
))
// hash map 
function commonElements(arr1, arr2, arr3) {
    let hash = {};
    let results = [];
    for (let num of arr1) {
        hash[num] = 1
    }
    for (let num of arr2) {
        if (hash[num] === 1) {
            hash[num] = 2
        }
    }
    for (let num of arr3) {
        if (hash[num] === 2) {
            result.push(num)
            hash[num] = 3
        }
    }
    return result
}
console.log(commonElements(
    [1, 2, 3, 4, 5],
    [2, 3, 5, 7],
    [3, 5, 8, 9]
))



//output - [3,5]