// Array.from() = untuk mengubah data menjadi array
const videos = Array.from(document.querySelectorAll('[data-duration]'))
const jumlahVideo = document.querySelector('.jumlah-video')
const totalDurasi = document.querySelector('.total-durasi')


let jsLanjutan = videos.filter(video => video.innerText.includes('JAVASCRIPT LANJUTAN'))
    .map(item => item.dataset.duration)
    .map(waktu => {
        const parts = waktu.split(':').map(part => parseFloat(part))
        return parts[0] * 60 + parts[1]
    })
    .reduce((total, detik) => total + detik)


const jam = Math.floor(jsLanjutan / 3600)

jsLanjutan = jsLanjutan - jam * 3600
const menit = Math.floor(jsLanjutan / 60)

const detik = jsLanjutan - menit * 60


const jumlah = videos.filter(video => video.innerText.includes('JAVASCRIPT LANJUTAN')).length
// const total = document.createTextNode(`${jam} jam ${menit} menit ${detik} detik`)
// totalDurasi.appendChild(total)

jumlahVideo.textContent = `${jumlah} video`
totalDurasi.textContent = `${jam} Jam ${menit} Menit ${detik} Detik`
