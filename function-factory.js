function factory(multiplier){
   
    return function(num){
       return num * multiplier;
    }
}

const double = factory(2);

console.log(double(5));
console.log(double(10));