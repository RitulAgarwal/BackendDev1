var _ = require('lodash');


var data = ["person", "person", 1, 2, 1, 2, 'name', 'age', '2'];
var filter = _.uniq(data);
console.log(filter);

console.log(_.isString(true));

// const notes = require('./notes')

// console.log(" i am on server");
// var age = notes.age;
// console.log(age);
// var resl = notes.addnum(5,6);
// console.log(resl);