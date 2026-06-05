
let Sum=(num)=>{
    let sum=0;
    while(num>0){
        let lDig=num%10;
        sum+=lDig;
        num=Math.floor(num / 10);
    }
    return sum;
};

export {Sum};