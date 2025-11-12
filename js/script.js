const API_KEY = "46fda378741a027b89e68ee9a62759c9"; // 🔑 Replace with your TMDB API key
const IMG_URL = "https://image.tmdb.org/t/p/w500";
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const movieGrid = document.getElementById("movieGrid");

// Fetch movies based on search
async function fetchMovies(query) {
  const response = await fetch(`https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}`);
  const data = await response.json();
  displayMovies(data.results);
}

// Display movies on screen
function displayMovies(movies) {
  movieGrid.innerHTML = "";
  if (!movies.length) {
    movieGrid.innerHTML = "<p>No results found 😔</p>";
    return;
  }

  movies.forEach(movie => {
    const { title, poster_path, vote_average, overview } = movie;

    const card = document.createElement("div");
    card.classList.add("movie-card");
    card.innerHTML = `
      <img src="${poster_path ? IMG_URL + poster_path : 'https://via.placeholder.com/500x750?text=No+Image'}" alt="${title}">
      <div class="movie-info">
        <h3>${title}</h3>
        <p>⭐ ${vote_average || 'N/A'}</p>
      </div>
      <div class="movie-overview">
        <h4>${title}</h4>
        <p>${overview || 'No overview available.'}</p>
      </div>
    `;
    movieGrid.appendChild(card);
  });
}

searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (query) fetchMovies(query);
});

searchInput.addEventListener("keyup", e => {
  if (e.key === "Enter") {
    const query = searchInput.value.trim();
    if (query) fetchMovies(query);
  }
});

// Default popular movies
async function loadPopularMovies() {
  const response = await fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`);
  const data = await response.json();
  displayMovies(data.results);
}

loadPopularMovies();
