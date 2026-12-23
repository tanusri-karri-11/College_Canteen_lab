// Campus Canteen — WT LAB TASK 03
const canteenName = "RGUKT Campus Canteen";
const GST_RATE = 0.05;
const foods = [{id:1,name:"Veg Fried Rice",price:80},{id:2,name:"Chicken Biryani",price:150},{id:3,name:"Masala Dosa",price:60},{id:4,name:"Sandwich",price:50},{id:5,name:"Fresh Juice",price:40}];
let cart = [];
let customerName = "Guest";
const $ = id => document.getElementById(id);
const money = n => "₹" + n.toFixed(2);

// MODULE 1: Variables and scopes
function exploreScope(){
 var legacyVar = "var: function/global scoped";
 let blockLet = "let: block scoped";
 const fixedConst = "const: constant binding";
 const globalExample = canteenName;
 function functionScope(){ let temporaryBill = 500; return "Function scope: temporaryBill = " + temporaryBill; }
 let blockExample;
 if(true){ let blockOnly = "Accessible only inside this block"; const blockConstant = 5; blockExample = blockOnly + "; const = " + blockConstant; }
 function outer(){ let lexicalValue = "Lexical scope value"; function inner(){return lexicalValue;} return inner(); }
 const result = [legacyVar,blockLet,fixedConst,"Global: "+globalExample,functionScope(),blockExample,"Lexical: "+outer()].join("\\n");
 $("scopeOutput").textContent=result; console.log(result);
}

// MODULE 2: Function types
function calculateTotal(price,quantity){return price*quantity;} // declaration
const calculateGST = function(amount){return amount*GST_RATE;}; // expression
const calculateDiscount = amount => amount*0.10; // arrow
(function(){console.log("Canteen Application Initialized");})(); // IIFE
$("declBtn").addEventListener("click",function(){ $("functionOutput").textContent="Function declaration: 100 × 2 = ₹"+calculateTotal(100,2); });
$("exprBtn").addEventListener("click",function(){ $("functionOutput").textContent="Function expression: GST on ₹500 = "+money(calculateGST(500)); });
$("arrowBtn").addEventListener("click",function(){ $("functionOutput").textContent="Arrow function: 10% discount on ₹500 = "+money(calculateDiscount(500)); });
$("anonBtn").addEventListener("click",function(){ $("functionOutput").textContent="Anonymous callback executed on click event."; console.log("Order button clicked"); });
$("iifeBtn").addEventListener("click",function(){const message=(function(){return "IIFE executed immediately when invoked.";})();$("functionOutput").textContent=message;});

// MODULE 3: Events
$("mouseTest").addEventListener("click",()=>{$("eventOutput").textContent="Mouse click event detected.";});
$("mouseTest").addEventListener("mouseover",()=>{$("mouseTest").style.background="#1c7b65";});
$("mouseTest").addEventListener("mouseout",()=>{$("mouseTest").style.background="";});
$("keyInput").addEventListener("keydown",e=>{$("keyOutput").textContent="keydown: "+e.key;console.log("keydown",e.key);});
$("keyInput").addEventListener("keyup",e=>{$("keyOutput").textContent="keyup: "+e.key;});
$("demoName").addEventListener("focus",e=>e.target.style.borderColor="#315da1");
$("demoName").addEventListener("blur",e=>e.target.style.borderColor="#cbd5e1");
$("demoForm").addEventListener("submit",e=>{e.preventDefault();$("eventOutput").textContent="Form submit event: "+$("demoName").value;});

// MODULE 4: Event handling and triggers
function listenerDemo(){ $("triggerOutput").textContent="addEventListener handler executed."; }
$("listenerBtn").addEventListener("click",listenerDemo);
$("removeBtn").addEventListener("click",()=>{$("listenerBtn").removeEventListener("click",listenerDemo);$("triggerOutput").textContent="Listener removed. Reload page to restore.";});
$("propertyBtn").onclick=function(){$("triggerOutput").textContent="DOM event property (onclick) executed.";};
function inlineDemo(){$("triggerOutput").textContent="Inline event handler executed."; }
$("autoAddBtn").addEventListener("click",()=>{$("foodGrid").querySelector(".add-btn")?.click();$("triggerOutput").textContent="Programmatically triggered first Add to Cart button via click().";});
$("cartItems").addEventListener("cartUpdated",()=>{$("triggerOutput").textContent="dispatchEvent: cart updated event received.";});
$("dispatchBtn").addEventListener("click",()=>{$("cartItems").dispatchEvent(new Event("cartUpdated"));});
document.addEventListener("orderPlaced",e=>{$("triggerOutput").textContent="CustomEvent received: order "+e.detail.orderId+" — "+e.detail.status;});

// MODULE 5: Popup boxes
$("alertBtn").addEventListener("click",()=>alert("Order notification demo: "+canteenName));
$("confirmBtn").addEventListener("click",()=>{const result=confirm("Do you want to place a demo order?");$("customerOutput").textContent=result?"Order Confirmed":"Order Cancelled";});
$("promptBtn").addEventListener("click",()=>{const name=prompt("Enter your name:");if(name!==null && name.trim()){$("customerOutput").textContent="Hello, "+name.trim()+"!";customerName=name.trim();}});

// FOOD MENU & CART
function renderFoods(filter=""){const grid=$("foodGrid");grid.innerHTML="";foods.filter(f=>f.name.toLowerCase().includes(filter.toLowerCase())).forEach(food=>{const card=document.createElement("article");card.className="food-card";card.innerHTML=`<h3>${food.name}</h3><p class="price">${money(food.price)}</p><button class="add-btn">Add to Cart</button><button class="secondary details-btn">Details (dblclick)</button>`;card.addEventListener("dblclick",()=>alert(`${food.name} costs ${money(food.price)}.`));card.querySelector(".add-btn").addEventListener("click",()=>addToCart(food.id));grid.appendChild(card);});}
function addToCart(id,qty=1){const item=cart.find(i=>i.id===id);if(item)item.qty+=qty;else{const food=foods.find(f=>f.id===id);cart.push({...food,qty});}renderCart();$("cartItems").dispatchEvent(new Event("cartUpdated"));}
function updateQty(id,delta){const item=cart.find(i=>i.id===id);if(item){item.qty+=delta;if(item.qty<=0)cart=cart.filter(i=>i.id!==id);}renderCart();}
function removeItem(id){cart=cart.filter(i=>i.id!==id);renderCart();}
function renderCart(){const box=$("cartItems");box.innerHTML="";cart.forEach(item=>{const row=document.createElement("div");row.className="cart-row";row.innerHTML=`<span><strong>${item.name}</strong><br>${money(item.price)} × ${item.qty} = ${money(item.price*item.qty)}</span><span class="qty"><button aria-label="Decrease">−</button><b>${item.qty}</b><button aria-label="Increase">+</button><button class="secondary">Remove</button></span>`;const buttons=row.querySelectorAll("button");buttons[0].onclick=()=>updateQty(item.id,-1);buttons[1].onclick=()=>updateQty(item.id,1);buttons[2].onclick=()=>removeItem(item.id);box.appendChild(row);});const subtotal=cart.reduce((sum,i)=>sum+i.price*i.qty,0);const gst=calculateGST(subtotal);const discount=calculateDiscount(subtotal);const total=subtotal+gst-discount;$("subtotal").textContent=money(subtotal);$("gst").textContent=money(gst);$("discount").textContent=money(discount);$("total").textContent=money(total);}
$("search").addEventListener("input",e=>renderFoods(e.target.value));
$("search").addEventListener("keyup",e=>console.log("Search keyup:",e.key));
$("clearCart").addEventListener("click",()=>{cart=[];renderCart();});
$("placeOrder").addEventListener("click",()=>{if(!cart.length){alert("Your cart is empty!");return;}if(!confirm("Confirm your order?"))return;const name=prompt("Please enter your name:",customerName);if(name===null||!name.trim())return;customerName=name.trim();const orderId=Math.floor(100+Math.random()*900);document.dispatchEvent(new CustomEvent("orderPlaced",{detail:{orderId,status:"Success",customerName}}));alert(`Order placed successfully, ${customerName}! Order ID: ${orderId}. Total: ${$("total").textContent}`);cart=[];renderCart();$("status").textContent=`Last order #${orderId} placed successfully.`;});
renderFoods();renderCart();console.log(canteenName+" initialized.");