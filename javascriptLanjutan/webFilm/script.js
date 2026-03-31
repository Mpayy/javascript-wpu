// const searchButton = document.querySelector('.search-button')

// searchButton.addEventListener('click', function () {
//     const inputKeyword = document.querySelector('.input-keyword')
//     fetch('http://www.omdbapi.com/?apikey=ed312722&s=' + inputKeyword.value)
//         .then(response => response.json())
//         .then(response => {
//             const movie = response.Search
//             let cards = ''
//             movie.forEach(m => cards += showMovie(m));
//             const movieContainer = document.querySelector('.movie-container')
//             movieContainer.innerHTML = cards

//             const modalDetailButton = document.querySelectorAll('.modal-detail-button')
//             modalDetailButton.forEach(button => {
//                 button.addEventListener('click', function () {
//                     const imdbid = this.dataset.imdbid
//                     fetch('http://www.omdbapi.com/?apikey=ed312722&i=' + imdbid)
//                         .then(response => response.json())
//                         .then(m => {
//                             const movieDetail = showMovieDetail(m)
//                             const modalBody = document.querySelector('.modal-body')
//                             modalBody.innerHTML = movieDetail
//                         })
//                 })
//             })
//         })
// })

const searchBtn = document.querySelector('.search-button')
searchBtn.addEventListener('click', async function () {
    const inputKeyword = document.querySelector('.input-keyword')

    const movies = await getMovie(inputKeyword.value)
    updateUi(movies)
})

document.addEventListener('click', async function (event) {
    if (event.target.classList.contains('modal-detail-button')) {
        const imdbid = event.target.dataset.imdbid
        const movieDetail = await getMovieDetail(imdbid)
        updateUiDetail(movieDetail)
    }
})

function getMovie(keyword) {
    return fetch('http://www.omdbapi.com/?apikey=ed312722&s=' + keyword)
        .then(response => response.json())
        .then(response => response.Search);
}

function updateUi(movies) {
    let cards = ''
    movies.forEach(movie => cards += showMovie(movie));
    const movieContainer = document.querySelector('.movie-container')
    movieContainer.innerHTML = cards
}

function showMovie(movie) {
    return `<div class="col-md-4 my-5">
            <div class="card">
                <img src="${movie.Poster}" class="card-img-top" alt="...">
                <div class="card-body">
                    <h5 class="card-title">${movie.Title}</h5>
                    <h6 class="card-subtitle mb-2 text-body-secondary">${movie.Year}</h6>
                    <a href="#" class="btn btn-primary modal-detail-button" data-bs-toggle="modal" data-bs-target="#movieDetailModal" data-imdbid="${movie.imdbID}">Show Details</a>
                </div>
            </div>
        </div>`
}

function getMovieDetail(imdbid) {
    return fetch('http://www.omdbapi.com/?apikey=ed312722&i=' + imdbid)
        .then(response => response.json())
        .then(m => m)
}

function updateUiDetail(m) {
    const movieDetail = showMovieDetail(m)
    const modalBody = document.querySelector('.modal-body')
    modalBody.innerHTML = movieDetail
}

function showMovieDetail(movie) {
    return `<div class="container-fluid">
                        <div class="row">
                            <div class="col-md-3">
                                <img src="${movie.Poster}" class="img-fluid">
                            </div>
                            <div class="col-md">
                                <ul class="list-group">
                                    <li class="list-group-item"><h4>${movie.Title} (${movie.Year})</h4></li>
                                    <li class="list-group-item"><strong>Director : ${movie.Director}</strong></li>
                                    <li class="list-group-item"><strong>Actors : ${movie.Actors}</strong></li>
                                    <li class="list-group-item"><strong>Writer : ${movie.Writer}</strong></li>
                                    <li class="list-group-item"><strong>Plot:</strong><br>${movie.Plot}</li>
                                </ul>
                            </div>
                        </div>
                    </div>`
}