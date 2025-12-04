/**
 * @param {string[]} strs
 * @return {string}
 */
var longestCommonPrefix = function(strs) {  
   var prefix=strs[0]  

   for(var i=0;i<prefix.length;i++){ 
     for(var j=1;j<strs.length;j++){
        if(strs[j][i]!=prefix[i]){   
            return prefix.substring(0, i) 

        }
     }
    
   }
   return prefix;
    
};
console.log('"'+longestCommonPrefix(["dog","racecar","car"])+'"')
console.log('"'+longestCommonPrefix(["flower","flow","flight"])+'"')