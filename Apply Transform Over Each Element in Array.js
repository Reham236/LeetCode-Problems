/**
 * @param {number[]} arr
 * @param {Function} fn
 * @return {number[]}
 */
var map = function(arr, fn) {
    let transformedArr=[];
    for(let i=0;i<arr.length;i++){
       transformedArr.push(fn(arr[i],i));
    }
    return transformedArr;
};
// let arr1=[1,2,3];
// let fn=function plusone(n) { return n + 1; }
// console.log(map(arr1,fn));