const ages = [32, 33, 16, 40];
const result = ages. filter (checkAge);
function checkAge(age) {
    return age>=18
}
console. log (result);