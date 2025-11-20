function Calculator(a:number=4,b:number=4):number{
    if(a>1 && b>1){
        return a*b;
    }
    return 0;
}
console.log(Calculator(2,3));