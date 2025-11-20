type Extend={
    extend:()=> void
};
type Intend={
    intend:()=> void
};
type interscept=Extend&Intend
let text:interscept={
    extend:()=>{},
    intend:()=>{}
};
console.log(text.extend())