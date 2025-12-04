/**
 * @param {number[]} nums
 * @param {Function} fn
 * @param {number} init
 * @return {number}
 */
var reduce = function(nums, fn, init) {
    let value=init;
         if(nums.length==0){
            return init;
         }else{
            for(let i=0;i<nums.length ;i++){
              value=fn(value,nums[i]);
            }
            return value;
         }
       
    
    
};
var nums = [1, 2, 3, 4];
fn = function sum(accum, curr) { return accum + curr; }
var initial = 0
var result=reduce(nums,fn,initial);
console.log(result);//10

// let nums = [1,2,3,4]
// let fn = function sum(accum, curr) { return accum + curr * curr; }
// let init = 100;
// var result=reduce(nums,fn,init);
// console.log(result);//130

// let nums =[];
// let fn = function sum(accum, curr) { return 0; }
// let init = 25
// var result=reduce(nums,fn,init); 
// console.log(result); //25