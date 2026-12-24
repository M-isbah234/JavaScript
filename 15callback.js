// 1. define the call back function, ie the phone number
const notifyCustomer = (message) => {
    console.log("Pizza is ready");
};
// 2. define the outer function that takes the callback function as an argument
function orderPizza(callback) {
    console.log("Order received. Preparing pizza...");
    
    //3. call the callback when the work is finished
    callback();
}
// 4. pass the function with reference to the outer function
orderPizza(notifyCustomer);

///////////////////
//////////////////

function orderFood(callback) {
  console.log("Cooking food...");
  callback(); // food is ready -> call the function back
}

function eatFood() {
  console.log("Eating now!");
}

orderFood(eatFood);
// 1. Cooking food...
// 2. Eating now!
