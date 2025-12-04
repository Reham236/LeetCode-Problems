/**
 * @param {string} s
 * @return {number}
 */
var romanToInt = function (s) {
  let RomanToInt = new Map([
    ["I", 1],
    ["V", 5],
    ["X", 10],
    ["L", 50],
    ["C", 100],
    ["D", 500],
    ["M", 1000]
  ])
  var sum = 0;  
  for (var i = 0; i < s.length; i++) {
    switch (s[i]) {      
      case "I":
        if(s[i+1]=="V"){
          sum+=4;
          i++;
        }else if(s[i+1]=="X"){
          sum+=9;
          i++;
        }else{
          sum+=1;
        }
        break;
      case "C":
        if(s[i+1]=="M"){
          sum+=900;
          i++;
        }else if(s[i+1]=="D"){
          sum+=400;
          i++;
        }else{
          sum+=100;
         
        }
        break;
      case "X":
        if(s[i+1]=="L"){
          sum+=40;
          i++;
        }else if(s[i+1]=="C"){
          sum+=90;
          i++;
        }
        else{
          sum+=10;
         

        }
        break;
      default:
        sum += RomanToInt.get(s[i]);

    };
    
  }
  return sum;
};
console.log(romanToInt("III")) 
console.log(romanToInt("LVIII")) 

console.log(romanToInt("MCMXCIV")) 


