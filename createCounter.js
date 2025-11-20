function createCounter(){
    let count = 0;
    return{
        increment(){
            count++;
        console.log("Count Value:",count);
        },
        decrement(){
            count--;
            console.log("count value:",count);
        },
        getCount(){
            return count;
        }
    }
}

const counter = createCounter();
counter.increment();
counter.increment();
console.log(counter.getCount());
