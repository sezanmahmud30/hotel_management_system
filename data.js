window.APP_DATA = {
 menu:[
  {id:1,name:"Chicken Biryani",category:"Main Course",price:250,stock:30,emoji:"🍛",available:true},
  {id:2,name:"Beef Steak",category:"Main Course",price:480,stock:15,emoji:"🥩",available:true},
  {id:3,name:"Margherita Pizza",category:"Main Course",price:350,stock:20,emoji:"🍕",available:true},
  {id:4,name:"Grilled Chicken",category:"Main Course",price:320,stock:18,emoji:"🍗",available:true},
  {id:5,name:"Classic Burger",category:"Main Course",price:200,stock:25,emoji:"🍔",available:true},
  {id:6,name:"French Fries",category:"Sides",price:120,stock:40,emoji:"🍟",available:true},
  {id:7,name:"Garden Salad",category:"Sides",price:150,stock:22,emoji:"🥗",available:true},
  {id:8,name:"Fresh Lime",category:"Drinks",price:100,stock:35,emoji:"🍹",available:true},
  {id:9,name:"Cold Coffee",category:"Drinks",price:150,stock:28,emoji:"🥤",available:true},
  {id:10,name:"Chocolate Shake",category:"Drinks",price:180,stock:20,emoji:"🍫",available:true},
  {id:11,name:"Chocolate Cake",category:"Dessert",price:160,stock:12,emoji:"🍰",available:true},
  {id:12,name:"Ice Cream",category:"Dessert",price:100,stock:24,emoji:"🍨",available:true}
 ],
 orders:[
  {id:1256,customer:"Rahim Ahmed",table:"T-05",type:"Dine In",items:[{id:1,name:"Chicken Biryani",price:250,qty:2}],amount:500,status:"Completed",time:"10:45 AM"},
  {id:1255,customer:"Nusrat Jahan",table:"Takeaway",type:"Takeaway",items:[{id:5,name:"Classic Burger",price:200,qty:2}],amount:400,status:"Preparing",time:"10:32 AM"},
  {id:1254,customer:"Tanvir Hasan",table:"T-03",type:"Dine In",items:[{id:3,name:"Margherita Pizza",price:350,qty:1}],amount:350,status:"Served",time:"10:20 AM"}
 ],
 tables:Array.from({length:20},(_,i)=>({id:i+1,status:i===1||i===4||i===8?"Occupied":i===5||i===12?"Reserved":"Available"})),
 customers:[{id:1,name:"Rahim Ahmed",phone:"01711111111",visits:8},{id:2,name:"Nusrat Jahan",phone:"01822222222",visits:4},{id:3,name:"Tanvir Hasan",phone:"01933333333",visits:2}],
 staff:[{id:1,name:"Admin User",role:"Owner",phone:"01700000000",salary:0},{id:2,name:"Karim Uddin",role:"Chef",phone:"01711112222",salary:18000},{id:3,name:"Mita Akter",role:"Waiter",phone:"01811112222",salary:12000}],
 inventory:[{id:1,name:"Basmati Rice",unit:"kg",stock:18,min:10},{id:2,name:"Chicken",unit:"kg",stock:6,min:8},{id:3,name:"Cooking Oil",unit:"L",stock:12,min:5},{id:4,name:"Cheese",unit:"kg",stock:3,min:5},{id:5,name:"Potato",unit:"kg",stock:25,min:10}]
};