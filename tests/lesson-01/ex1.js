// Tao file ex1. j s dê giài bài sau:
// a.	Khai bâo mot hằng sô number vôi giâ tri là 12.
// b.	Khai bâo mot biên name vôi giâ tri là "my number"
// c.	Khai bâo mot biên isEven vôi giâ tri. là sai.
// d.	Kiêm tra nêu number là sô chân: gân lai isEven thành giâ tri düng.

 //a. Khai báo hằng số number có giá trị 12
const number = 12;

// b. Khai báo biến name có giá trị "my number"
let name = "my number";

// c. Khai báo biến isEven có giá trị false
let isEven = false;

// d. Kiểm tra number có phải số chẵn không
if (number % 2 === 0) {
    isEven = true;
}

console.log("Number:", number);
console.log("Name:", name);
console.log("Is Even:", isEven);
