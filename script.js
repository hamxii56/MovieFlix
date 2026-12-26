const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const movieGrid = document.getElementById("movie-grid");
const loadingDiv = document.getElementById("loading");
const errorDiv = document.getElementById("error");
const modal = document.getElementById("modal");

// Get your FREE key at https://www.omdbapi.com/apikey.aspx and paste it below.
// The app does not work without a key — OMDb needs one for every request.
// Never commit a real key to a public repo.
const API_KEY = "YOUR_OMDB_API_KEY";

searchForm.addEventListener("submit", async(e) => {
    e.preventDefault();
    const movieName = searchInput.value.trim();

    if (movieName === "") {
        showError(" Write Movie Name 😂");
        return;
    }

    await searchMovies(movieName);
});

async function searchMovies(name) {
    if (!API_KEY || API_KEY === "YOUR_OMDB_API_KEY") {
        showError("Add your free OMDb API key in script.js — see README.");
        return;
    }

    loadingDiv.style.display = "block";
    errorDiv.style.display = "none";
    movieGrid.innerHTML = "";

    try {
        const response = await fetch(`https://www.omdbapi.com/?s=${name}&apikey=${API_KEY}`);
        const data = await response.json();

        loadingDiv.style.display = "none";

        if (data.Response === "True") {
            displayMovies(data.Search);
        } else {
            showError(data.Error || "Movie not Found");
        }
    } catch (error) {
        loadingDiv.style.display = "none";
        showError("Network error. Internet Check");
        console.log(error);
    }
}

function showError(msg) {
    errorDiv.textContent = msg;
    errorDiv.style.display = "block";
}


function displayMovies(movies) {
    movieGrid.innerHTML = "";

    movies.forEach(movie => {
        const poster = movie.Poster === "N/A" ? "https://placehold.co/300x450?text=No+Poster" : movie.Poster;

        const card = `
            <div class="card" data-id="${movie.imdbID}">
                <img src="${poster}" alt="${movie.Title}">
                <h3>${movie.Title}</h3>
                <p style="text-align:center; color:#aaa; padding-bottom:10px;">${movie.Year}</p>
            </div>
        `;
        movieGrid.innerHTML += card;
    });


    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('click', () => {
            const movieId = card.getAttribute('data-id');
            getMovieDetails(movieId);
        });
    });
}

async function getMovieDetails(id) {
    modal.style.display = "block";
    modal.innerHTML = `<p style="color:white; text-align:center; padding:50px;">Loading...</p>`;

    try {
        const response = await fetch(`https://www.omdbapi.com/?i=${id}&plot=full&apikey=${API_KEY}`);
        const data = await response.json();

        if (data.Response === "True") {
            modal.innerHTML = `
                <div class="modal-content">
                    <span class="close">&times;</span>
                    <img src="${data.Poster !== "N/A" ? data.Poster : 'https://placehold.co/300x450?text=No+Poster'}" alt="${data.Title}">
                    <div class="modal-text">
                        <h2>${data.Title} (${data.Year})</h2>
                        <p><strong>IMDB:</strong> ${data.imdbRating} ⭐ | <strong>Runtime:</strong> ${data.Runtime}</p>
                        <p><strong>Genre:</strong> ${data.Genre}</p>
                        <p><strong>Plot:</strong> ${data.Plot}</p>
                        <p><strong>Actors:</strong> ${data.Actors}</p>
                    </div>
                </div>
            `;


            document.querySelector('.close').addEventListener('click', () => {
                modal.style.display = "none";
            });
        }
    } catch (error) {
        modal.innerHTML = `<p style="color:red; text-align:center;">Error loading details</p>`;
        console.log(error);
    }
}

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});
