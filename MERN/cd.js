<div class="top-categories">
 <div class="cat active" onclick="setCategory('All',this)">All</div>
 <div class="cat" onclick="setCategory('Fruits',this)">🍎 Fruits</div>
 <div class="cat" onclick="setCategory('Vegetables',this)">🥦 Vegetables</div>
 <div class="cat" onclick="setCategory('Dairy',this)">🥛 Dairy</div>
 <div class="cat" onclick="setCategory('Beverages',this)">🥤Beverages</div>
 <div class="cat" onclick="setCategory('baby',this)">👶🏻 Baby</div>
 <div class="cat" onclick="setCategory('Bread',this)">🍞 Bread</div>
 <div class="cat" onclick="setCategory('Snacks',this)">🍟 Snacks</div>
 <div class="cat" onclick="setCategory('Toiletries',this)">🧴 Toiletries </div>
</div>

const products=[
 // 🍎 Fruits
 {id:1,name:"Apple",price:80,category:"Fruits",image:"apple.jpg"},
 {id:2,name:"Banana",price:60,category:"Fruits",image:"banana.jpg"},
 {id:3,name:"Grapes",price:90,category:"Fruits",image:"grapes.jpg"},
 {id:4,name:"Strawberry",price:120,category:"Fruits",image:"strawberry.jpg"},
 {id:5,name:"Mango",price:150,category:"Fruits",image:"mango.jpg"},

 // 🥦 Vegetables
 {id:6,name:"Tomato",price:40,category:"Vegetables",image:"tomato.jpg"},
 {id:7,name:"Potato",price:45,category:"Vegetables",image:"potato.jpg"},
 {id:8,name:"Onion",price:50,category:"Vegetables",image:"onion.jpg"},
 {id:9,name:"Carrot",price:60,category:"Vegetables",image:"carrot.jpg"},
 {id:10,name:"Cucumber",price:30,category:"Vegetables",image:"cucumber.jpg"},
 {id:11,name:"Spinach",price:25,category:"Vegetables",image:"spinach.jpg"},
 {id:12,name:"Cabbage",price:35,category:"Vegetables",image:"cabbage.jpg"},
 {id:13,name:"Cauliflower",price:55,category:"Vegetables",image:"cauli.jpg"},
 {id:14,name:"Peas",price:90,category:"Vegetables",image:"peas.jpg"},
 {id:15,name:"Okra",price:45,category:"Vegetables",image:"okra.jpg"},
 {id:16,name:"Sweet Potato",price:50,category:"Vegetables",image:"sweetpotato.jpg"},
 {id:17,name:"Aubergine",price:70,category:"Vegetables",image:"aubergine.jpg"},
 {id:18,name:"Pudina",price:20,category:"Vegetables",image:"pudina.jpg"},
 {id:19,name:"Coriander",price:15,category:"Vegetables",image:"coriander.jpg"},
 {id:20,name:"Ginger",price:35,category:"Vegetables",image:"ginger.jpg"},

 // 🥛 Dairy
 {id:21,name:"Milk",price:32,category:"Dairy",image:"milk.jpg"},
 {id:22,name:"Curd",price:30,category:"Dairy",image:"curd.jpeg"},
 {id:23,name:"Butter",price:100,category:"Dairy",image:"butter.jpg"},
 {id:24,name:"Cheese",price:120,category:"Dairy",image:"cheese.jpg"},
 {id:25,name:"Paneer",price:250,category:"Dairy",image:"paneer.jpg"},
 {id:26,name:"Ghee",price:600,category:"Dairy",image:"ghee.jpg"},
];
