// let jumlahAngkot = 10;
// let angkotBeroperasi = 6;
// // let noAngkot = 1;

// while (noAngkot <= angkotBeroperasi) {
//     console.log(`Angkot no.${noAngkot} beroperasi dengan baik`)
//     noAngkot++
// }

// for (let noAngkot = angkotBeroperasi + 1; noAngkot <= jumlahAngkot; noAngkot++) {
//     console.log(`Angkot no.${noAngkot} tidak beroperasi dengan baik`)

// }

// for (let noAngkot = 1; noAngkot <= jumlahAngkot; noAngkot++) {
//     if (noAngkot <= angkotBeroperasi && noAngkot != 5) {
//         console.log(`Angkot no.${noAngkot} beroperasi dengan baik`)
//     }
//     else if (noAngkot == 5 || noAngkot == 8 || noAngkot == 10) {
//         console.log(`Angkot no.${noAngkot} sedang lembur`)
//     }
//     else console.log(`Angkot no.${noAngkot} sedang tidak beroperasi`)

// }

// let s = '';

// for (let i = 0; i <= 5; i++) {
//     for (let j = 5; j > i; j--) {
//         s += ' '

//     }

//     for (let k = 0; k <= (2 * i - 1); k++) {
//         s += '*'

//     }
//     s += '*\n'
// }
// console.log(s)

// let penumpang = [];

// let tambahPenumpang = function (namaPenumpang, penumpang) {
//     if (penumpang.length == 0) {
//         penumpang.push(namaPenumpang);

//         return penumpang;
//     } else {
//         if (penumpang.includes(namaPenumpang)) {
//             console.log(`${namaPenumpang} sudah ada di dalam angkot`)

//             return penumpang;
//         }
//         for (let i = 0; i < penumpang.length; i++) {
//             if (penumpang[i] == undefined) {
//                 penumpang[i] = namaPenumpang;

//                 return penumpang;
//             }
//             else if (i == penumpang.length - 1) {
//                 penumpang.push(namaPenumpang);
//                 return penumpang;
//             }
//         }
//     }
// }

// let hapusPenumpang = function (namaPenumpang, penumpang) {
//     if (penumpang.length == 0) {
//         console.log(`Penumpang masih kosong`)

//         return penumpang;
//     } else {
//         for (let i = 0; i < penumpang.length; i++) {
//             if (penumpang[i] == namaPenumpang) {
//                 penumpang[i] = undefined

//                 return penumpang;
//             }
//             else if (i == penumpang.length - 1) {
//                 console.log(`${namaPenumpang} tidak ada didalam angkot`)
//                 return penumpang;

//             }

//         }

//     }
// }

// Soal 1: Antrian Sederhana

// Buat sistem antrian:

// tambahAntrian(nama) → masuk ke belakang
// panggilAntrian() → yang paling depan keluar
// lihatAntrian() → tampilkan semua antrian

// Contoh:

// ["A", "B", "C"]
// panggil → "A" keluar
// hasil → ["B", "C"]

// let antrian = [];

// let tambahAntrian = function (nmrAntrian, antrian) {
//     if (antrian.includes(nmrAntrian)) {
//         console.log(`Nomer antrian ${nmrAntrian} sudah ada!!`)
//         console.log('\nAntrian')

//         return antrian;
//     }

//     console.log(`Nomer antrian ${nmrAntrian} sudah di tambahkan`)
//     antrian.push(nmrAntrian)
//     console.log('\nAntrian')

//     return antrian;

// }

// let panggilAntrian = function (antrian) {
//     if (antrian.length == 0) {
//         console.log('Belum ada antrian!!')

//         return antrian;
//     }

//     let keluar = antrian.shift()
//     console.log(`Nomer antrian ${keluar} dipanggil`);

//     return antrian;
// }

// Soal 2: Angkot Versi Upgrade

// Masih angkot kamu, tapi lebih “realistis”:

// Tambahkan fitur:

// Maksimal penumpang 5 orang
// Kalau penuh → tampilkan "Angkot penuh"
// Tidak boleh nama duplikat

// let penumpang = [];

// let tambahPenumpang = function (namaPenumpang, penumpang) {
//     if (penumpang.includes(namaPenumpang)) {
//         console.log(`${namaPenumpang} sudah ada di dalam angkot`);

//         return penumpang;
//     } else {
//         for (let i = 0; i < penumpang.length; i++) {
//             if (penumpang[i] == undefined) {
//                 penumpang[i] = namaPenumpang;

//                 return penumpang;
//             }
//         }

//         if (penumpang.length < 5) {
//             penumpang.push(namaPenumpang);
//         } else {
//             console.log("Penumpang sudah penuh!!");
//         }

//         return penumpang;
//     }
// };

// let hapusPenumpang = function (namaPenumpang, penumpang) {
//     if (penumpang.length == 0) {
//         console.log(`Penumpang masih kosong`);

//         return penumpang;
//     } else {
//         for (let i = 0; i < penumpang.length; i++) {
//             if (penumpang[i] == namaPenumpang) {
//                 penumpang[i] = undefined;

//                 return penumpang;
//             } else if (i == penumpang.length - 1) {
//                 console.log(`${namaPenumpang} tidak ada didalam angkot`);
//                 return penumpang;
//             }
//         }
//     }
// };



// Soal 3: Hitung Frekuensi Nama

// Dari array:
// ["A", "B", "A", "C", "B", "A"]

// Buat hasil:
// {
//   A: 3,
//   B: 2,
//   C: 1
// }

// Clue: pakai object

// let data = ["A", "B", "A", "C", "B", "A"];

// let hasil = {};

// for (let i = 0; i < data.length; i++) {
//     let item = data[i];

//     if (hasil[item]) {
//         hasil[item]++;
//     } else {
//         hasil[item] = 1;
//     }
// }

// console.log(hasil);

// function Angkot(sopir, trayek, penumpang, kas) {
//     this.sopir = sopir;
//     this.trayek = trayek || [];
//     this.penumpang = penumpang || [];
//     this.kas = kas;

//     this.penumpangNaik = function (namaPenumpang) {
//         if (this.penumpang.includes(namaPenumpang)) {
//             alert('Nama penumpang sudah ada')
//         } else {
//             for (let i = 0; i < this.penumpang.length; i++) {
//                 if (this.penumpang[i] === undefined) {
//                     this.penumpang[i] = namaPenumpang;

//                     return this.penumpang;
//                 }
//             }
//             this.penumpang.push(namaPenumpang)
//             return this.penumpang;
//         }
//     }

//     this.penumpangTurun = function (namaPenumpang, bayar) {
//         if (this.penumpang.length === 0) {
//             alert('Belum ada penumpang')
//             return false
//         } for (let i = 0; i < this.penumpang.length; i++) {
//             if (this.penumpang[i] === namaPenumpang) {
//                 this.penumpang[i] = undefined
//                 this.kas += bayar;

//                 return this.penumpang;
//             }

//             alert('Penumpang tidak ada!!')
//         }
//     }
// }

// let angkot = new Angkot('Achmad Rifaih', ['Ujung Menteng', 'Pulo Gadung'], [], 0)


// DOM

// node.appendChild = simpan ke akhir dari sebuah element parents
// buat dulu elemen barunya
const pBaru = document.createElement('p');
const textPBaru = document.createTextNode('paragraf baru');
// rangkai elemen barunya
pBaru.appendChild(textPBaru);
// ambil tempat nyimpan elemennya
const sectionA = document.getElementById('a');
// taruh atau simpan element baru pada tempatnya
sectionA.appendChild(pBaru);


// node.insertBefore(elemen barunya, sebelum apa)
// buat elemen barunya
const liBaru = document.createElement('li');
const texsLiBaru = document.createTextNode('Item Baru');
// taruh elemen barunya
liBaru.appendChild(texsLiBaru);
// tetapkan tempatnya
// parentnya apa
const ul = document.querySelector('section#b ul');
// ditempatkan sebelum apa
// const li2 = document.querySelector('section#b ul li:nth-child(2)')
const li2 = ul.querySelector('li:nth-child(2)')
// taruh elemen barunya
ul.insertBefore(liBaru, li2)


// node.removeChild()
// tangkap parentnya
const sectionARemove = document.getElementById('a');
// tangkap targetnya
// const link = document.querySelector('section#a a')
const link = document.getElementsByTagName('a')[0]

sectionARemove.removeChild(link)


// node.replaceChild(elemen baru, tempatnya)
// tangkap parent
const sectionBReplace = document.querySelector('#b')
// tankap target yang mau diganti
const pReplace = document.querySelector('#b p')
// buat element barunya
const h2Baru = document.createElement('h2')
const textH2Baru = document.createTextNode('Judul Baru')
// rangkai element barunya
h2Baru.appendChild(textH2Baru)

// taruh dan tempatkan elemen barunya
sectionBReplace.replaceChild(h2Baru, pReplace)


// DOM Event

// inlineHTML attribute (tidak disarankan karena mencampur html dan JS)
const p1 = document.querySelector('.p1')

function ubahWarnaP1() {
    p1.style.backgroundColor = 'lightblue'
}

// Element method
const p2 = document.querySelector('.p2')
function ubahWarnaP2() {
    p2.style.backgroundColor = 'lightblue'
}
p2.onclick = ubahWarnaP2

const p4 = document.querySelector('section#b h2');

p4.addEventListener('click', () => {
    const ul = document.querySelector('section#b ul')

    const liBaru = document.createElement('li')
    const textLiBaru = document.createTextNode('item baru')

    liBaru.appendChild(textLiBaru);

    ul.appendChild(liBaru)
})
