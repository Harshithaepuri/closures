function outer(){
    let count = 0;

    return function(){
        count++;
        console.log(count);
    }
}

const counterA = outer();
counterA();
counterA();

const counterB = outer();
counterB();