//Tạo file ex4.js thêm vào code đáp án cho đề bài sau 
//a.khai báo chiều cao của bạn 
//b.in ra cân nặng lý tưởng, cân nặng tối đa, cân nặng tối thiểu trên cùng 1 dòng
//Cac thong so sire khoe difoc tinh nhu sau:
// Can nang lý  tuởng = Sô lẻ củaa chiêu cao (tinh bang cm) x 9 rôi chia 10 Mire cân tôi 6a = Bàng sô lê cùa chiêu cao (tinh bang cm)
// Mức cân tôi thiêu = Sô lè cùa chiêu cao (tinh bàng cm) x 8 rôi chia 10
// Nhu vây. nêu ban cao 1,7m: tức 170cm thi :
// Cân cân nang lý tưởng cùa ban là: 70x9:10 = 63 kg
// Cân nang tôi đa là: 70kg
// Cân nang tôi thiêu là: 70 x 8:10 = 56 kg
// Pham vi âp dung: Công thi/c âp dung cho chiêu cao >100

// a. Khai báo chiều cao
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Nhap chieu cao cua ban (cm): ', function(height) {

    const heightNumber = Number(height);

    if (heightNumber > 100) {

        const baseWeight = heightNumber - 100;
        const idealWeight = baseWeight * 9 / 10;
        const maxWeight = baseWeight;
        const minWeight = baseWeight * 8 / 10;

        console.log(`Can nang ly tuong: ${idealWeight} kg`);
        console.log(`Can nang toi da: ${maxWeight} kg`);
        console.log(`Can nang toi thieu: ${minWeight} kg`);

    } else {
        console.log('Chieu cao khong hop le');
    }

    rl.close();
});