// Tagged Template
const nama = 'Achmad Rifaih'
const umur = 26

function coba(strings, ...values) {
    // let kata = ''
    // strings.forEach((str, i) => {
    //     kata += `${str}${values[i] || ''}`

    // });
    // return kata
    return strings.reduce((kata, exp, i) => `${kata}${exp}${values[i] || ''}`, '')
}

const str = coba`Halo nama saya ${nama}, Umur saya ${umur} tahun`
console.log(str)