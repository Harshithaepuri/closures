function memoize(fn){
   const cache = {};

   return function(...args){
    const key = JSON.stringify(args);

    if(cache[key]) {
        console.log("from cache", key);
        return cache[key];
    }

    const result = fn(...args);
    cache[key] = result;
    return cache[key];
   }
}

const add = memoize((a,b) => a+b);
console.log(add(2,3));
console.log(add(5,5));
console.log(add(2,3));