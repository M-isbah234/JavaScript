function makeCounter() {
  let count = 0; // lives inside makeCounter's scope
  return function () {
    count+=13; // remembers `count`
    return count;
  };
}
const counter = makeCounter(); // makeCounter finishes here
console.log(counter());
console.log(counter());
console.log(counter());
/////////////////

/////////////////
function createBankAccounr() {
  let balance = 50;
  return function() {
    balance*=3;
    return balance
  };
}
  const totallBalance = createBankAccounr();
  console.log(totallBalance());
  console.log(totallBalance());
  console.log(totallBalance());
/////////////

/////////////
function rateLimiter() {
  let requestCount = 5;
  return function() {
    requestCount **=2;
    return requestCount
  };
}
  const totallRequest = rateLimiter();
  console.log(totallRequest());
  console.log(totallRequest());
/////////////

////////////
function debounce(){
  let handleInput = 100;
  return function(){
    handleInput /=2;
    return handleInput
  };
}
  const timerId = debounce();
  console.log(timerId());
  console.log(timerId());
///////////

//////////
  function once(){
    let execute =50;
    return function (){
      execute -=10;
      return execute
    };
  }
  const hasRun = once();
  console.log(hasRun());
  console.log(hasRun());
  console.log(hasRun());
///////////////

//////////////
function createDiscount(){
  let discountPercent= 10;
  let totallAmmount= 100;
  return function (){
    let discount = (totallAmmount * discountPercent) /100;
    totallAmmount -= discount;
    return totallAmmount;
  };
}
  const apply = createDiscount();
  console.log(apply());
  console.log(apply());
  console.log(apply());

//////////