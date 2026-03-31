const h1 = document.querySelector('h1')
const input = document.querySelector('#input')
const btnTambah = document.querySelector('#btnTambah')
const ul = document.querySelector('ul')

let todos = []

const saved = localStorage.getItem('todos')
if (saved) {
    todos = JSON.parse(saved)
}

function renderTodos() {
    ul.innerHTML = ''

    todos.forEach(todo => {
        const li = document.createElement('li')
        li.innerText = todo.text

        const btnHapus = document.createElement('button')
        btnHapus.innerText = 'Hapus'

        btnHapus.addEventListener('click', () => {
            todos = todos.filter(t => t.id != todo.id)
            localStorage.setItem('todos', JSON.stringify(todos))
            renderTodos()
        })

        li.appendChild(btnHapus)
        ul.appendChild(li)

    })
}
renderTodos()

btnTambah.addEventListener('click', () => {
    if (input.value.trim() === '') {
        alert('duar!!')
        return
    }
    todos.push({
        id: Date.now(),
        text: input.value
    })
    localStorage.setItem('todos', JSON.stringify(todos))
    renderTodos()
    input.value = ''
})