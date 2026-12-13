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