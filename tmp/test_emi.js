// Simulated loan calculator logic
const D = { amount: 1000000, rate: 7, term: 20 };
function f0(x){return x.toFixed(2)};
function f2(x){return x.toFixed(2)};
function calc(){
  var P=D.amount,r=D.rate/100/12,n=D.term*12;
  var emi=P*r*(Math.pow(1+r,n))/(Math.pow(1+r,n)-1);
  var total=emi*n,intr=total-P;
  return {P:P, R:D.rate, n:n, emi:emi, total:total, intr:intr};
}
// Test
var result = calc();
console.log("EMI:", f2(result.emi));
console.log("Total interest:", f0(result.intr));
console.log("Success!");