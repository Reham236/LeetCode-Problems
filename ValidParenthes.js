/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function (s) {
    var arr = [];
    for (var i = 0; i < s.length; i++) {
        if (s[i] == '(' || s[i] == '[' || s[i] == '{') {
            arr.push(s[i]);
        } else {
            if(arr.length==0)  return false;
           

           if (
            (arr[arr.length - 1] == '(' && s[i] == ')') ||
                (arr[arr.length - 1] == '{' && s[i] == '}') ||
                (arr[arr.length - 1] == '[' && s[i] == ']')) {
                    arr.pop();
           }else{
            return false
           }

        }
           
       
    }



if (arr.length > 0) {
    return false;
}


return true;
    
};
console.log(isValid("]"))
// console.log(isValid("()"))
// console.log(isValid("()[]{}"))
// console.log(isValid("(]"))
// console.log(isValid("([])"))