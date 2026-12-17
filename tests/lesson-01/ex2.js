//Tạo ra file ex2.js, kiểm tra đoạn code sau sai ở đâu, sửa lại và đưa nội dung đáp án vào file:
// const myName = Alex;
// myName = Nagi;
// console.log (myName);
//-> thiếu dấu nháy cho cả 2 biến có thể sử dụng dấu nháy đơn hoặc dấu nháy đôi 


//nếu sử dụng  "let" thay cho "const" -> Kết quả sẽ là Nagi 
let myName = "Alex" ;
myName = "Nagi" ;
console.log (myName);


//nếu sử dụng "const" mà vẫn để nguyên biến  "Nagi" -> kết quả sẽ sai 
// nếu ẩn biến "Nagi" kế quả sẽ là "Alex" 
const mynaMe = "Alex";
mynaMe = "Nagi";
console.log (mynaMe);
