//these question are asked in infosys
//we done through built in method 
let arr = ["a","b","a","c","b","a"]
let result = arr.reduce((acc,value)=>{
    acc[value] = (acc[value] || 0)+1
    return acc
 },{})
// console.log(result)
//solve through own logic
let fre ={}
for(let i of arr){
    if(fre[i]){
fre[i]++
    }else{
        fre[i] =1
    }
}
console.log(fre)