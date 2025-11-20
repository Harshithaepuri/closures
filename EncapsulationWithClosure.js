function bankAcc(initialBalance){
    let balance = initialBalance;

    return{
        deposit(amount){
            balance = balance + amount;
        },
        withdraw(amount){
            balance = balance - amount;
        },
        getBalance(){
            return balance;
        },
    };
}

const myAcc = bankAcc(1000);

myAcc.deposit(1000);
console.log(myAcc.getBalance());

myAcc.withdraw(500);
console.log(myAcc.getBalance());

myAcc.balance = 200;
console.log(myAcc.getBalance());