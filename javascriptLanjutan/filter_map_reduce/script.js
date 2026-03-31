const angka = [-1, 8, 9, 1, 4, -5, -4, 3, 2, 9];

// mencari angka >= 3
//  for
// const newAngka = []
// for (let i = 0; i < angka.length; i++) {
//     if (angka[i] >= 3) {
//         newAngka.push(angka[i])
//     }
// }

// console.log(newAngka)


// filter untuk mencari sesuatu dari array dan menghasilkan array baru
const newAngkaF = angka.filter(a => a >= 3)
console.log(newAngkaF)

// map untuk memetakan sebuah array dengan function yang baru
const newAngkaM = angka.map(a => a * 2)
console.log(newAngkaM)

// reduce untuk melakukan sesuatu pada elemen array
// (5)ini adalah nilai awal + -1 + 8 + 9 + 1 + 4 + -5 + -4 + 3 + 2 + 9
const newAngkaR = angka.reduce((accumulator, currentValue) => accumulator + currentValue, 5)
console.log(newAngkaR)

// Method Chaining
const hasil = angka.filter(a => a > 5).map(a => a * 3).reduce((acc, cur) => acc + cur);
console.log(hasil)