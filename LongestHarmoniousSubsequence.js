/**
 * @param {number[]} nums
 * @return {number}
 */
var findLHS = function(nums) {
    var res=[];
   for(let i = 0; i < nums.length; i++) {
        for(let j = i + 1; j < nums.length; j++) {
            if(Math.abs(nums[i] - nums[j]) === 1) {
                res.push(nums[i] ,nums[j]);
                return res.length;
            }
        }
    }
};
console.log(findLHS([1,3,2,2,5,2,3,7])); // 5