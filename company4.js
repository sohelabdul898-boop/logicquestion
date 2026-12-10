// these question was ask in infoedge

//we solve the problem through built in method
let arr = [1,2,3,1,2,4]
let results = arr.filter((value,index,array)=>{
     return array.indexOf(value) !== index
})
 console.log(results)
 // it is the perfect optimized approach
let seen ={};
let result =[]
for(let i of arr ){
    if (seen[i]) {
        result.push(i)
    }else{
        seen[i]= true
    }
}
console.log(result);
// output - [ 1, 2 ]
