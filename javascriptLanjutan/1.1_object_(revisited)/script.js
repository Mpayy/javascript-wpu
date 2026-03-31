// Cara membuat object pada Javascript

// 1. Object Literal
const mahasiswaOL = {
    nama: 'Achmad Rifaih',
    energi: 10,
    makan: function (porsi) {
        this.energi = this.energi + porsi
        console.log(`Halo ${this.nama}, Selamat Makan`)
    }
}

// Function Declaration
function MahasiswaFD(nama, energi) {
    let mahasiswa = {};

    mahasiswa.nama = nama;
    mahasiswa.energi = energi;
    mahasiswa.makan = function (porsi) {
        this.energi += porsi
        console.log(`Halo ${this.nama}, Selamat Makan`)
    }

    return mahasiswa;
}
let mahasiswaFD = MahasiswaFD('Achmad Rifaih', 10)


// 3. Constructor Function (Ini yang akan sering di pakai)
function MahasiswaCF(nama, energi) {
    this.nama = nama;
    this.energi = energi;
    this.makan = function (porsi) {
        this.energi += porsi;
        console.log(`Halo ${this.nama}, Selamat Makan`)
    }
}
let mahasiswaCF = new MahasiswaCF('Achmad Rifaih', 10)



// Latihan

// Bikin sistem karakter game dengan aturan berikut.
// Buat object bernama Player yang punya properti:

// nama
// health (awal 100)
// stamina (awal 50)

// Method yang harus ada:
// makan(porsi) → stamina bertambah
// lari(jarak) → stamina berkurang
// kenaSerangan(damage) → health berkurang
// istirahat(jam) → health dan stamina bertambah

// Aturan penting:
// Kalau stamina 0, lari() tidak boleh jalan
// Kalau health 0, semua aksi tidak boleh jalan (player mati)
// Setiap method harus pakai this

// Sekarang bagian yang bikin lo mikir:

// Buat 3 versi dari Player ini:

// Object Literal (1 player saja)
// Function Declaration (bisa bikin banyak player)
// Constructor Function (pakai new)

// Lalu di bawahnya, buat simulasi:

// Buat 2 player berbeda
// Player 1 makan, lari, kena serangan
// Player 2 istirahat, lari, makan
// Console.log hasil akhir health dan stamina masing masing

// Object Literal Version
const playerOL = {
    nama: 'Player',
    health: 100,
    stamina: 50,
    status: function () {
        if (this.health <= 0) {
            return 'Mati';
        }
        return 'Hidup';
    },

    makan: function (porsi) {
        if (this.status() === 'Mati') {
            console.log(`Player Status = ${this.status()}`)
            return
        }
        this.stamina += porsi;
        console.log(`[${this.nama}] | Health: ${this.health} | Stamina: ${this.stamina} | Aksi: Makan ${porsi}`);
    },

    lari: function (jarak) {
        if (this.status() === 'Mati') {
            console.log(`Player Status = ${this.status()}`)
            return
        }
        if (this.stamina < jarak) {
            alert(`Stamina tidak cukup!!`);
            return;
        }

        this.stamina -= jarak;
        console.log(`[${this.nama}] | Health: ${this.health} | Stamina: ${this.stamina} | Aksi: Lari ${jarak}`);
    },

    kenaSerangan: function (damage) {
        if (this.status() === 'Mati') {
            console.log(`Player Status = ${this.status()}`)
            return
        }

        this.health -= damage
        if (this.health < 0) {
            this.health = 0
        }
        console.log(`[${this.nama}] | Health: ${this.health} | Stamina: ${this.stamina} | Aksi: Kena serangan ${damage}`);
    },

    istirahat: function (jam) {
        if (this.status() === 'Mati') {
            console.log(`Player Status = ${this.status()}`)
            return
        }
        this.health += jam
        this.stamina += jam
        console.log(`[${this.nama}] | Health: ${this.health} | Stamina: ${this.stamina} | Aksi: Istirahat ${jam}`);
    }
}

// Function Declaration Version
function PlayerFD(nama, health, stamina) {
    let player = {}

    player.nama = nama;
    player.health = health || 100;
    player.stamina = stamina || 50;

    player.status = function () {
        if (this.health <= 0) {
            return 'Mati';
        }
        return 'Hidup';
    }

    player.makan = function (porsi) {
        if (this.status() === 'Mati') {
            console.log(`Player Status = ${this.status()}`)
            return
        }
        this.stamina += porsi;
        console.log(`[${this.nama}] | Health: ${this.health} | Stamina: ${this.stamina} | Aksi: Makan ${porsi}`);
    }

    player.lari = function (jarak) {
        if (this.status() === 'Mati') {
            console.log(`Player Status = ${this.status()}`)
            return
        }
        if (this.stamina < jarak) {
            alert(`Stamina tidak cukup!!`);
            return;
        }

        this.stamina -= jarak;
        console.log(`[${this.nama}] | Health: ${this.health} | Stamina: ${this.stamina} | Aksi: Lari ${jarak}`);
    }

    player.kenaSerangan = function (damage) {
        if (this.status() === 'Mati') {
            console.log(`Player Status = ${this.status()}`)
            return
        }

        this.health -= damage
        if (this.health < 0) {
            this.health = 0
        }
        console.log(`[${this.nama}] | Health: ${this.health} | Stamina: ${this.stamina} | Aksi: Kena serangan ${damage}`);
    }

    player.istirahat = function (jam) {
        if (this.status() === 'Mati') {
            console.log(`Player Status = ${this.status()}`)
            return
        }
        this.health += jam
        this.stamina += jam
        console.log(`[${this.nama}] | Health: ${this.health} | Stamina: ${this.stamina} | Aksi: Istirahat ${jam}`);
    }

    return player;
}

// let playerFD1 = PlayerFD('Player 1')
// playerFD1.makan(10)
// playerFD1.lari(20)
// playerFD1.kenaSerangan(50)

// let playerFD2 = PlayerFD('Player 2')
// playerFD2.makan(10)
// playerFD2.lari(20)
// playerFD2.kenaSerangan(50)


// Constructor Function Version
function PlayerCF(nama, health, stamina) {
    this.nama = nama;
    this.health = health || 100;
    this.stamina = stamina || 50;
}

PlayerCF.prototype.status = function () {
    if (this.health <= 0) {
        return 'Mati';
    }
    return 'Hidup';
}

PlayerCF.prototype.makan = function (porsi) {
    if (this.status() === 'Mati') {
        console.log(`Player Status = ${this.status()}`)
        return
    }
    this.stamina += porsi;
    console.log(`[${this.nama}] | Health: ${this.health} | Stamina: ${this.stamina} | Aksi: Makan ${porsi}`);
}

PlayerCF.prototype.lari = function (jarak) {
    if (this.status() === 'Mati') {
        console.log(`Player Status = ${this.status()}`)
        return
    }
    if (this.stamina < jarak) {
        alert(`Stamina tidak cukup!!`);
        return;
    }

    this.stamina -= jarak;
    console.log(`[${this.nama}] | Health: ${this.health} | Stamina: ${this.stamina} | Aksi: Lari ${jarak}`);
}
PlayerCF.prototype.kenaSerangan = function (damage) {
    if (this.status() === 'Mati') {
        console.log(`Player Status = ${this.status()}`)
        return
    }

    this.health -= damage
    if (this.health < 0) {
        this.health = 0
    }
    console.log(`[${this.nama}] | Health: ${this.health} | Stamina: ${this.stamina} | Aksi: Kena serangan ${damage}`);
}
PlayerCF.prototype.istirahat = function (jam) {
    if (this.status() === 'Mati') {
        console.log(`Player Status = ${this.status()}`)
        return
    }
    this.health += jam
    this.stamina += jam
    console.log(`[${this.nama}] | Health: ${this.health} | Stamina: ${this.stamina} | Aksi: Istirahat ${jam}`);
}

// let playerCF1 = new PlayerCF('Player 1')
// playerCF1.makan(10)
// playerCF1.lari(10)
// playerCF1.kenaSerangan(10)

// let add = (function () {
//     let count = 0;
//     return function () {
//         return ++count
//     }
// })()

// console.log(add())
// console.log(add())
// console.log(add())
// console.log(add())