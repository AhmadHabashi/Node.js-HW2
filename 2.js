
for(let num =2; num<237;num++){
let IsPrime=true;
for(let i =2; i<237 && IsPrime ;i++){
if(IsPrime %i===0)
  IsPrime=false;
}
if(IsPrime)
  console.log(num);
}