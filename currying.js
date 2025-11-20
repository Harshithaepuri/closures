function parent(a){

    return function (b){
        return function (c){
            return a+b+c;
        }
    }
}

console.log(parent(2)(2)(2));
