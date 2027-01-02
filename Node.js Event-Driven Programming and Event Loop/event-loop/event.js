import EventEmitter from "node:events";

    const emitter = new EventEmitter()

    // Event registration

   // event create
   emitter.on("orderPlaced", (orderName, orderPrice)=>{
    console.log(`Order ${orderName} and price: ${orderPrice} Placed successfully`)
   })   

   emitter.on("orderPlaced", ()=>{
    console.log("Notification send to the user");
   })
   emitter.on("orderPlaced", ()=>{
    console.log("Email send");
   })

   emitter.on("orderPlaced", ()=>{
    console.log("Inventory updated");
   })
   emitter.emit("orderPlaced", "iphone 18", 150000)
