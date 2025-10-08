// 1. Buatlah program untuk menampilkan output bilangan prima setelah input 
// bilangan tertentu! misal
// -input = 13, maka outputnya adalah 17
// -input = 8, maka outputnya adalah 11

// let angka = 13;
// let hasil = angka + 1;
// let total = 0;

// for(let i = angka; i<= hasil; i++){
//     let faktor = 0;

//     for(let j = 1; j <= i; j++){
//         if(i % j == 0){
//             faktor++;
//         }
//     }
//     if(faktor==2){
//         total += i;
//     } else {
//         hasil++;
//         i = hasil - 1;
//     }
// }

// console.log(`${hasil} adalah bilangan prima setelah input ${angka}`);




// 2. Buatlah program untuk menghitung jumlah bilangan prima pada rentang
// input awal sampai input akhir, misal
// -input awal : 1 , input akhir : 12, maka outputnya adalah 2+3+5+7+11 = 28

let angka_awal = 1;
let angka_akhir= 12;
let total = 0;

for(let i = angka_awal; i<= angka_akhir; i++){
    let faktor = 0;

    for(let j = 1; j <= i; j++){
        if(i % j == 0) {
            faktor++;
        } 
    }
    if(faktor==2){
        total += i;  
    }
}

console.log(`jumlah bilangan pada rentang ${angka_awal} sampai ${angka_akhir} adalah ${total}`);

