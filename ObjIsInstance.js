/**
 * @param {*} obj
 * @param {*} classFunction
 * @return {boolean}
 */
var checkIfInstanceOf = function(obj, classFunction) {
    if (obj == null || typeof classFunction !== "function") return false;

    // Handle primitives
    if (classFunction === Number && typeof obj === "number") return true;
    if (classFunction === String && typeof obj === "string") return true;
    if (classFunction === Boolean && typeof obj === "boolean") return true;
    if (classFunction === BigInt && typeof obj === "bigint") return true;
    if (classFunction === Symbol && typeof obj === "symbol") return true;

    // Special case: all non-null/undefined values are considered instances of Object
    if (classFunction === Object && obj !== null && obj !== undefined) return true;

    // Handle objects
    return obj instanceof classFunction;
};

func = () => checkIfInstanceOf(Date, Date)
console.log(func()); // true
