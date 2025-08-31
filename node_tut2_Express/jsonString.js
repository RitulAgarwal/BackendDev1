const jsonString = '{"name": "John", "age": 30, "city": "New York"}';
console.log(typeof jsonString,jsonString ); // Output: object

const jsonObject = JSON.parse(jsonString); // Convert JSON string to objectconsole.log(jsonObject.name); // Output: John
console.log(typeof jsonObject, jsonObject); // Output: object
console.log(jsonObject.age); // Output: 30
// const objectToConvert = { name: "Alice", age: 25 };
// const jsonStringified = JSON.stringify(objectToConvert); // Convert object
// // JSON string
// console.log(jsonStringified); // Output: {"name": "Alice", "age":25}