//these question was ask in infoagain
let arr = [2,7,11,4,5]
let target =18;
let map ={}
for(let i =0;i<arr.length;i++){
    let diff = target - arr[i]
    if (map[diff] !== undefined) {
        console.log("index:",[map[diff],i])
    }
    map[arr[i]] =i
}
//output  - index: [ 1, 2 ]