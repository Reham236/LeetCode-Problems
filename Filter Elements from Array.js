/**
 * @param {number[]} arr
 * @param {Function} fn
 * @return {number[]}
 */
var filter = function(arr, fn) {
    let filteredArr=[];
    for(let i=0;i< arr.length;i++)
    {
       if(Boolean(fn(arr[i],i))){
        filteredArr.push(arr[i])
       } 
    }
    return filteredArr;
};
let  arr1=[0,10,20,30];
let  fun1 =function greaterThan10(n) { return n > 10; }
console.log(filter(arr1,fun1))
let  arr2=[-2,-1,0,1,2];
let  fun2 =function plusOne(n) { return n + 1 }
console.log(filter(arr2,fun2))
let  arr3=[1,2,3];
let  fn = function firstIndex(n, i) { return i === 0; }
console.log(filter(arr3,fn))