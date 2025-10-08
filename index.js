console.log("Online Food Ordering");
try{
let username=prompt("Enter your name");
if(!username){
    alert("Name not entered. Exiting...");
    throw Error ( "No name entered");
}

let confirmorder= confirm(`Hello ${username}! Do you want to order food?`);
if(!confirmorder){
    alert("Goodbye! See you next time!");
    throw  Error("Order Cancelled");
}

 let menu = {
    1: { name: "Pizza" , price: 150},
    2: { name: "Burger", prize: 100},
    3: { name: "Sandwich", prize: 80}
 };
 let menuchoice = prompt("Choose a food item: \n1.Pizza - Rs.150 \n2.Burger - Rs.100 \n3.Sandwich - Rs.80");
 if(!menu[menuchoice]){
    alert ("Invalid choice!");
    throw  Error("Invalid menu choice");
}

let quantity = parseInt(prompt(`Enter the quantity for ${menu[menuchoice].name}:`));
if(isNaN(quantity) || quantity<1){
    alert("Invalid quantity!");
    throw  Error("Invalid quantity entered");
}

let total=menu[menuchoice].prize * quantity;

let Bill= new Promise((resolve,reject) => {
        if (total>0){
            resolve (`You ordered ${menu[menuchoice].name}(s). Total=Rs.${total}`);
        } 
        else{
            reject("Error Calculating Bill!");
        }
});

Bill.then((message) => alert(message))
.catch((error) => alert(error));

} catch(error) {
    alert("something went wrong: "+ error.message);
}