//1. API Task - User Names Uppercase

let api="https://jsonplaceholder.typicode.com/users"
fetch(api) .then(response => response.json())
 .then(users => {
    const upperNames = users.map(user => user.username.toUpperCase());
    
    console.log("Usernames in UPPERCASE:", upperNames);
  })
  .catch(error => console.log('Error:', error));

  //output:Usernames in UPPERCASE: (10) ['BRET', 'ANTONETTE', 'SAMANTHA', 'KARIANNE', 'KAMREN', 'LEOPOLDO_CORKERY', 'ELWYN.SKILES', 'MAXIME_NIENOW', 'DELPHINE', 'MORIAH.STANTON']


  //2. API Task - Expensive Products

let api1 = "https://fakestoreapi.com/products"
fetch(api1)
  .then((response) => response.json())
  .then((products) => {
    let expensiveProducts = products.filter((product) => {
      return product.price > 100;
    });
    console.log(expensiveProducts);
  })
  .catch((error) => {
    console.log("Error:", error);
  });

  //output:(8) [{…}, {…}, {…}, {…}, {…}, {…}, {…}, {…}]
/*0
: 
{id: 1, title: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops', price: 109.95, description: 'Your perfect pack for everyday use and walks in th…to 15 inches) in the padded sleeve, your everyday', category: "men's clothing", …}
1
: 
{id: 5, title: "John Hardy Women's Legends Naga Gold & Silver Dragon Station Chain Bracelet", price: 695, description: 'From our Legends Collection, the Naga was inspired…th love and abundance, or outward for protection.', category: 'jewelery', …}
2
: 
{id: 6, title: 'Solid Gold Petite Micropave ', price: 168, description: 'Satisfaction Guaranteed. Return or exchange any or…eed. Return or exchange any order within 30 days.', category: 'jewelery', …}
3
: 
{id: 10, title: 'SanDisk SSD PLUS 1TB Internal SSD - SATA III 6 Gb/s', price: 109, description: 'Easy upgrade for faster boot up, shutdown, applica…drive capacity, host device, OS and application.)', category: 'electronics', …}
4
: 
{id: 11, title: 'Silicon Power 256GB SSD 3D NAND A55 SLC Cache Performance Boost SATA III 2.5', price: 109, description: '3D NAND flash are applied to deliver high transfer…e optimized performance and enhanced reliability.', category: 'electronics', …}
5
: 
{id: 12, title: 'WD 4TB Gaming Drive Works with Playstation 4 Portable External Hard Drive', price: 114, description: "Expand your PS4 gaming experience, Play anywhere F… capacity, 3-year manufacturer's limited warranty", category: 'electronics', …}
6
: 
{id: 13, title: 'Acer SB220Q bi 21.5 inches Full HD (1920 x 1080) IPS Ultra-Thin', price: 599, description: '21. 5 inches Full HD (1920 x 1080) widescreen IPS …egree. Vertical viewing angle-178 degree 75 hertz', category: 'electronics', …}
7
: 
category
: 
"electronics"
description
: 
"49 INCH SUPER ULTRAWIDE 32:9 CURVED GAMING MONITOR with dual 27 inch screen side by side QUANTUM DOT (QLED) TECHNOLOGY, HDR support and factory calibration provides stunningly realistic and accurate color and contrast 144HZ HIGH REFRESH RATE and 1ms ultra fast response time work to eliminate motion blur, ghosting, and reduce input lag"
id
: 
14
image
: 
"https://fakestoreapi.com/img/81Zt42ioCgL._AC_SX679_t.png"
price
: 
999.99
rating
: 
{rate: 2.2, count: 140}
title
: 
"Samsung 49-Inch CHG90 144Hz Curved Gaming Monitor (LC49HG90DMNXZA) – Super Ultrawide Screen QLED " */


  // 3. Date Concept Task - Digital Clock

let now = new Date();
let hours = now.getHours();
let minutes = now.getMinutes(); 
let seconds = now.getSeconds();
console.log(hours + " : " + minutes + " : " + seconds);

//output: 11 : 47 : 29

// 4. String Concept Task - Username Checker

let username = "   Naveen Kumar   ";
let Name = username.trim();
let upperName = Name.toUpperCase();
let check = upperName.includes("KUMAR");
console.log("Final String:", upperName);
console.log("Includes KUMAR:", check);

//output: Final String: NAVEEN KUMAR
// Includes KUMAR: true

//5. Array Concept Task - Student Rank System

let marks = [450,300,700,200,900]
marks.sort((a, b) => b - a);
console.log("Sorted marks:", marks); 
let top3 = marks.slice(0, 3);
console.log("Top 3 marks:", top3);

//output: Sorted marks: (5) [900, 700, 450, 300, 200]
// Top 3 marks: (3) [900, 700, 450]