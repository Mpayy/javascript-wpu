// var tanya = true;
// while( tanya ) {
//     // menangkap pilihan player
//     var p = prompt('pilih : gajah, semut, orang');

//     // menangkap pilihan computer
//     // membangkitkan bilangan random
//     var comp = Math.random();

//     if( comp < 0.34 ) {
//         comp = 'gajah';
//     } else if( comp >= 0.34 && comp < 0.67 ) {
//         comp = 'orang';
//     } else {
//         comp = 'semut';
//     }

//     // menentukan rules
//     var hasil = '';
//     if( p == comp ) {
//         hasil = 'SERI!';
//     } else if( p == 'gajah' ) {
//         hasil = ( comp == 'orang' ) ? 'MENANG!' : 'KALAH!';
//     } else if( p == 'orang' ) {
//         hasil = ( comp == 'gajah' ) ? 'KALAH!' : 'MENANG!';
//     } else if( p == 'semut' ) {
//         hasil = ( comp == 'orang' ) ? 'KALAH' : 'MENANG!';
//     } else {
//         hasil = 'memasukkan pilihan yang salah!';
//     }

//     // tampilkan hasilnya
//     alert('Kamu memilih : ' + p + ' dan Komputer memilih : ' + comp + '\nMaka hasilnya : Kamu ' + hasil);

//     tanya = confirm('lagi?');
// }

// alert('terimakasih sudah bermain.');

function getPilihanComputer() {
    // menangkap pilihan computer
    // membangkitkan bilangan random
    const comp = Math.random();

    if (comp < 0.34) return 'gajah';
    if (comp >= 0.34 && comp < 0.67) return 'orang';
    return 'semut';
}

function getHasil(comp, player) {
    if (player == comp) return 'SERI!';
    if (player == 'gajah') return (comp == 'orang') ? 'MENANG!' : 'KALAH!';
    if (player == 'orang') return (comp == 'gajah') ? 'KALAH!' : 'MENANG!';
    if (player == 'semut') return (comp == 'orang') ? 'KALAH' : 'MENANG!';
}

function putar() {
    const imgComputer = document.querySelector('.imgComputer')
    const gambar = ['gajah', 'orang', 'semut']
    let i = 0
    const waktuMulai = new Date().getTime()

    setInterval(() => {
        if (new Date().getTime() - waktuMulai > 1000) {
            clearInterval;
            return;
        }
        imgComputer.setAttribute('src', `img/${gambar[i++]}.png`)
        if (i == gambar.length) i = 0
    }, 100)
}

// const pGajah = document.querySelector('.gajah')
// pGajah.addEventListener('click', () => {
//     const pComp = getPilihanComputer();
//     const pPlayer = pGajah.className;
//     const hasil = getHasil(pComp, pPlayer);

//     const imgComputer = document.querySelector('.imgComputer')
//     imgComputer.setAttribute('src', `img/${pComp}.png`)

//     const info = document.querySelector('.info')
//     info.innerHTML = hasil
// })

// const pOrang = document.querySelector('.orang')
// pOrang.addEventListener('click', () => {
//     const pComp = getPilihanComputer();
//     const pPlayer = pOrang.className;
//     const hasil = getHasil(pComp, pPlayer);

//     const imgComputer = document.querySelector('.imgComputer')
//     imgComputer.setAttribute('src', `img/${pComp}.png`)

//     const info = document.querySelector('.info')
//     info.innerHTML = hasil
// })

// const pSemut = document.querySelector('.semut')
// pSemut.addEventListener('click', () => {
//     const pComp = getPilihanComputer();
//     const pPlayer = pSemut.className;
//     const hasil = getHasil(pComp, pPlayer);

//     const imgComputer = document.querySelector('.imgComputer')
//     imgComputer.setAttribute('src', `img/${pComp}.png`)

//     const info = document.querySelector('.info')
//     info.innerHTML = hasil
// })

const pilihan = document.querySelectorAll('li img')
// console.log(pilihan)

pilihan.forEach((e) => {
    e.addEventListener('click', () => {
        const pComp = getPilihanComputer();
        const pPlayer = e.className;
        const hasil = getHasil(pComp, pPlayer);

        putar()

        setTimeout(() => {
            const imgComputer = document.querySelector('.imgComputer')
            imgComputer.setAttribute('src', `img/${pComp}.png`)

            const info = document.querySelector('.info')
            info.innerHTML = hasil
        }, 1000)


    })
})
