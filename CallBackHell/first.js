// Zomato Order

const orderDetail={
    orderId:'123123',
    food:["Pizza","biryani","coke"],
    cost:620,
    customer_name:"Rohit",
    customer_location:"Futahawa",
    restaurant:"Chatka Matka"
}
function placedOrder(orderDetail,callback) {
    console.log(`${orderDetail.cost}Payment is in progress...`);

    setTimeout(() => {
        console.log("Payment is received and order placed!");
        orderDetail.status=true;
        callback(orderDetail);
    }, 3000);
}

function preparingOrder(orderDetail,callback) {
    console.log("Your food preparation has started...");

    setTimeout(() => {
        console.log("Your order is now prepared!");
        callback();
    }, 3000);
}

function pickupOrder(callback) {
    console.log("Delivery boy is on the way to pick up the order...");

    setTimeout(() => {
        console.log("I have picked up the order!");
        callback();
    }, 3000);
}

function deliverOrder(){
    console.log("I am on my way to deliver order");

    setTimeout(()=>{
        console.log("Order delivered succesfully");
    },3000)
}

// callback hell
placedOrder(orderDetail,(orderDetail) => {
    preparingOrder(orderDetail,() => {
        pickupOrder(()=>{
            deliverOrder();
        });
    });
});
