const container = document.querySelector('.container')
const jumbo = document.querySelector('.jumbo')
const thumbs = document.querySelectorAll('.thumb')

container.addEventListener('click', (con) => {
    if (con.target.className == 'thumb') {
        jumbo.src = con.target.src
    }

    jumbo.classList.add('fade')

    setTimeout(() => {
        jumbo.classList.remove('fade')
    }, 500);

    thumbs.forEach((thumb) => {
        // for ( thumb.classList.contains('active')) {
        //     thumb.classList.remove('active')
        // }

        thumb.className = 'thumb'
    })

    con.target.classList.add('active')
})