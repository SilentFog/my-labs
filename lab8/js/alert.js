// function min(a, b) { return a < b ? a : b; }
// console.log(min(3, 6));

// const min = function (a, b) { return a < b ? a : b; }
// console.log(min(10, 2));

// const min = (a, b) => a < b ? a : b;
// console.log(min(9, 6));

// function progres(base, count) {
//     if (count <= 0) {
//         return base.toString();
//     }

//     let progres = [];
//     for (let i = 1; i <= count; i++) {
//         progres.push(base * i);
//     }

//     return progres.join(', ');
// }
// console.log(progres(7, 7));

// function calculate(Fn, num1, num2) {
//     return Fn(num1, num2);
// }
// const sum = (a, b) => a + b;
// const result = calculate(sum, 5, 10);
// console.log(result); 

// function sum() {
//   let total = 0;
//   for (let i = 0; i < arguments.length; i++) {
//     total += arguments[i];
//   }
//   return total;
// }
// console.log(sum(1, 2, 3, 4)); 

// const sumArrow = (...args) => {
//   let total = 0;

//   for (const value of args) {
//     total += value;
//   }

//   return total;
// };

// console.log(sumArrow(5, 10, 15)); 
// function getHandler(type) {
//   if (type === 'jpg') {
//     return function() {
//       console.log('Функція опрацювання файлів jpg');
//     };
//   }

//   if (type === 'png') {
//     return function() {
//       console.log('Функція опрацювання файлів png');
//     };
//   }

//   return function() {
//     console.log('Невідомий тип файлу');
//   };
// }


// const jpgFunc = getHandler('jpg');
// jpgFunc(); 

// const pngFunc = getHandler('png');
// pngFunc(); 

// function applyOperation(a, b, operation) {
//   return operation(a, b);
// }
// function sum(x, y) {
//   return x + y;
// }
// const result = applyOperation(5, 3, sum);
// console.log(result); 

// const sum = (a, b) => a + b;
// function name(arg) {
// }


// let fitnessVisitors = {};
// fitnessVisitors.visits = [
//     "Петренко Петро Петрович – 3",
//     "Сидоров Михайло Миколайович – 2"
// ];
// document.write("<h3>Частота відвідувань фітнес центру (тиждень):</h3>");
// document.write("<ol>");
// fitnessVisitors.visits.forEach(visitor => {
//     document.write("<li>" + visitor + "</li>");
// });
// document.write("</ol>");

// let images = [
//     "images/pic_1.jpg",
//     "images/pic_2.jpg",
//     "images/pic_3.jpg",
//     "images/pic_4.jpg",
//     "images/pic_5.jpg",
//     "images/pic_6.jpg"
// ];

// let gallery = document.getElementById('gallery');
// let rowIndex = 0;
// while (rowIndex < 2) {
//     let rowDiv = document.createElement('div');
//     rowDiv.className = 'row';
//     for (let i = rowIndex * 3; i < (rowIndex + 1) * 3; i++) {
//         let img = document.createElement('img');
//         img.src = images[i];
//         rowDiv.appendChild(img);
//     }
//     gallery.appendChild(rowDiv);
//     rowIndex++;
// }
