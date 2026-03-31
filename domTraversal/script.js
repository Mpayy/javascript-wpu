// const x = document.querySelectorAll('.close')
// const card = document.querySelectorAll('.card')

// x.addEventListener('click', () => {
//     card.style.display = 'none'
// })

// for (let i = 0; i < x.length; i++) {
//     x[i].addEventListener('click', (e) => {
//         e.target.parentElement.style.display = 'none'
//     })
// }

// x.forEach((event) => {
//     event.addEventListener('click', (e) => {
//         e.target.parentElement.style.display = 'none'
//         e.preventDefault() // untuk menghentikan event default tag a
//         e.stopPropagation() // batas event berhenti, jadi event ini tidak mempengaruhi event parentnya
//     })
// })

// const cards = document.querySelectorAll('.card')
// cards.forEach((card) => {
//     card.addEventListener('click', (e) => {
//         alert('duar!!')
//     })
// })

const container = document.querySelector('.container')

container.addEventListener('click', (e) => {
    if (e.target.className == 'close') {
        e.target.parentElement.style.display = 'none'
    }
})

// Dom Traversal Method
// - parentNode
// - parentElement
// - nextSibling
// - nextElementSibling
// - previousSibling
// - previousElementSibling

// const nama = document.querySelector('.nama')
// console.log(nama.parentElement)
// console.log(nama.previousSibling)
// console.log(nama.previousElementSibling.previousElementSibling)
// console.log(nama.nextElementSibling)
// console.log(nama.nextElementSibling.nextElementSibling)

