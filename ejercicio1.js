const setMap = new Map();

setMap.set('nombre', 'Alisson');
setMap.set('edad', 22);
setMap.set('ciudad', 'Quito');

console.log(setMap.get('nombre'));  
console.log(setMap.get('edad'));   
console.log(setMap.get('ciudad')); 

/*
// Create a Map by passing an Array of key-value pairs to the Map constructor
const arrayMap = new Map([
    ['key1', 'value1'],
    ['key2', 'value2'],
    ['key3', 'value3']
]);

// Accessing values in the Map
console.log(arrayMap.get('key1'));  // Output: "value1"
console.log(arrayMap.get('key2'));  // Output: "value2"
console.log(arrayMap.get('key3'));  
*/

/*
const map = new Map();
map.size;    // 0

const map = new Map([[1, "uno"], [2, "dos"]]);
map.size;    // 2

const map = new Map([[1, "uno"], [2, "dos"], [1, "tres"]]);
map.size;    // 2 (El 1->"tres" sobreescribe al anterior)
*/