

export function points(){
let p=100;

let cash=localStorage.getItem("cartTotal");

const TP=Number(cash/p);
localStorage.setItem("total_points",JSON.stringify(TP));
}

const pp= apiUrl:"CONV.JS";