const lagu = {
    judul: 'Lampu Kuning',
    penyanyi: 'Juicy Luicy'
}

const el = `<div class="lagu">
    <ul>
        <li>Judul Lagu = ${lagu.judul}</li>
        <li>Penyanyi = ${lagu.penyanyi} ${(lagu.feat) ? `(feat)${lagu.feat}` : ''}</li>
    </ul>
</div>`

// document.body.innerHTML = el

const mhs = {
    nama: 'Achmad Rifaih',
    semester: 3,
    mataKuliah: [
        'Mata Kuliah 1',
        'Mata Kuliah 2',
        'Mata Kuliah 3',
    ]
}

function cetakMataKuliah(mataKuliah) {
    return `
    <ol>
        ${mataKuliah.map(mk => `<li>${mk}</li>`).join('')}
    </ol>
    `
}

const el1 = `<div class="mhs">
    <h2>Nama: ${mhs.nama}</h2>
    <span>Semester: ${mhs.semester}</span>
    <h4>Mata Kuliah:</h4>
    ${cetakMataKuliah(mhs.mataKuliah)}
</div>`




document.body.innerHTML = el1