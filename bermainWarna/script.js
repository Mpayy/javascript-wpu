const tUbahWarna = document.getElementById('tUbahWarna');

tUbahWarna.addEventListener('click', () => {
    // document.body.style.backgroundColor = 'lightblue'
    // document.body.setAttribute('class', 'biru-muda')
    document.body.classList.toggle('biru-muda')
})

const tAcakWarna = document.createElement('button')
const textTombol = document.createTextNode('Acak Warna')
tAcakWarna.appendChild(textTombol)
tAcakWarna.setAttribute('type', 'button')

tUbahWarna.after(tAcakWarna)

tAcakWarna.addEventListener('click', () => {
    const r = Math.round(Math.random() * 255 + 1)
    const g = Math.round(Math.random() * 255 + 1)
    const b = Math.round(Math.random() * 255 + 1)

    document.body.style.backgroundColor = `rgb(${r},${g},${b})`
})

// const sMerah = document.querySelector('input[name=sMerah]')
// const sHijau = document.querySelector('input[name=sHijau]')
// const sBiru = document.querySelector('input[name=sBiru]')

// sMerah.addEventListener('input', () => {
//     const r = sMerah.value
//     const g = sHijau.value
//     const b = sBiru.value

//     document.body.style.backgroundColor = `rgb(${r},${g},${b})`
// })

// sHijau.addEventListener('input', () => {
//     const r = sMerah.value
//     const g = sHijau.value
//     const b = sBiru.value

//     document.body.style.backgroundColor = `rgb(${r},${g},${b})`
// })

// sBiru.addEventListener('input', () => {
//     const r = sMerah.value
//     const g = sHijau.value
//     const b = sBiru.value

//     document.body.style.backgroundColor = `rgb(${r},${g},${b})`
// })

const range = document.querySelectorAll('input');

for (let i = 0; i < range.length; i++) {

    range[i].addEventListener('input', function () {
        const r = range[0].value;
        const g = range[1].value;
        const b = range[2].value;

        document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
    });
}


document.body.addEventListener('mousemove', (e) => {
    const xPos = Math.round((e.clientX / window.innerWidth) * 255)
    const yPos = Math.round((e.clientY / window.innerHeight) * 255)
    const zPos = Math.round(((e.clientX + e.clientY) / window.innerHeight) * 255)

    document.body.style.backgroundColor = `rgb(${xPos}, ${yPos},${zPos})`
})