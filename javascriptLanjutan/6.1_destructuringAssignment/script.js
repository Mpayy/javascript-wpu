// destructuring Assigment

// Memecah Array
const perkenalan = ['Halo', 'nama', 'saya', 'Achmad Rifaih']
const [a, b, c, d] = perkenalan
console.log(a)
console.log(b)
console.log(c)
console.log(d)

// kalau mau skip
const perkenalan1 = ['Halo', 'nama', 'saya', 'Achmad Rifaih']
const [e, , , h] = perkenalan1
console.log(e)
console.log(h)


// Swap Item
// let x = 1
// let z = 2
// console.log(x)
// console.log(z)

// [x, z] = [z, x]
// console.log(x)
// console.log(z)


// return value pada function
function coba() {
    return [1, 2]
}

const [satu, dua] = coba()
console.log(satu)
console.log(dua)

// Rest parameter
// const [...values] = [1, 2, 3, 4, 5, 6]
// console.log(values)


// Destructuring Object

const mhs = {
    nama: 'Achmad Rifaih',
    umur: 26
}
// note: kalau memecah object, nama variabel penangkapnya harus sama dengan nama propertinya
const { nama: n, umur: u, email: m = 'email@default.com' } = mhs
console.log(n)
console.log(u)
console.log(m)


let nama1, umur1
// Assigment tanpa deklarasi object
({ nama1, umur1 } = { nama1: 'Achmad Rifaih', umur1: 26 })

console.log(nama1)


const mhs1 = {
    nama: 'Achmad',
    umur: 26
}

const { ...values } = mhs1
console.log(Object.keys(values))
console.log(Object.values(values))
console.log(Object.entries(values))


// mengambil salah satu field(isi dari sebuah parameter) dari object
const mhs3 = {
    id: 123,
    nama: 'Achmad Rifaih',
    umur: 26
}

function getId({ id }) {
    return id
}

console.log(getId(mhs3))


function kalkulasi(a, b) {
    return {
        tambah: a + b,
        kurang: a - b,
        kali: a * b,
        bagi: a / b
    }
}

const { bagi, kali, kurang, tambah } = kalkulasi(2, 3)
console.log(tambah)