/**
 * @param {integer} init
 * @return { increment: Function, decrement: Function, reset: Function }
 */
var createCounter = function(init) {
    var resetValue = init;

    return {
        increment: function() {
            return ++init;
        },
        decrement: function() {
           return --init;
        },
        reset: function() {
            init = resetValue;
           return init;
        }
    };
   
};


const counter = createCounter(5)
var result =[];
    result.push(counter.increment(),counter.reset(),counter.decrement()); 

  
    
console.log(result) // [6, 5, 4]
