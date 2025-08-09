const moviesContainer = document.querySelector('.movies');

async function lakayi() {
    const url = 'https://imdb236.p.rapidapi.com/api/imdb/most-popular-movies';
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': 'dd5a6ab705mshdb8b9990b68647fp1113e9jsnb95a7961ce6a',
            'x-rapidapi-host': 'imdb236.p.rapidapi.com'
        }
    };

    try {
        const response = await fetch(url, options);
        const result = await response.json();
        console.log(result);
        
        moviesContainer.innerHTML = result.map(movie => `
            <div class="movie-card">
                <img src="${movie.primaryImage}" alt="${movie.primaryTitle}" class="movie-image">
                <h1 class="title">${movie.primaryTitle}</h1>
                <p class="date"> ${movie.releaseDate} </p>
            </div>
        `).join('');

    } catch (error) {
        console.error(error);
        moviesContainer.innerHTML = `<p>Failed to load movies 😢</p>`;
    }
}

lakayi();
