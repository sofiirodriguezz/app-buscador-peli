import { useState } from 'react'
import './MovieApp.css'

export const MovieApp = () => {

    const urlBase = 'https://api.themoviedb.org/3/search/movie'
    const API_KEY = '72660716426c88ee47954e591f15265c'

    const [search, setSearch] = useState('')
    const [movieList, setMovieList] = useState([])

    const handleInputChange = ({ target }) => {
        setSearch(target.value)
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        fetchMovies()

    }
    const fetchMovies = async () => {
        try {
            const res = await fetch(`${urlBase}?query=${search}&api_key=${API_KEY}&language=es-ES`)
            const data = await res.json()
            setMovieList(data.results)
        } catch (error) {
            console.error('Ha ocurrido un error:', error)
        }
    }

    return (
        <div className='container'>
            <h1 >Buscador de películas</h1>
            <form onSubmit={handleSubmit} >
                <input
                    type="text"
                    placeholder='Ingrese una película'
                    value={search}
                    onChange={handleInputChange}
                />
                <button className='search-button'>Buscar</button>
            </form>
            {movieList &&
                <div className='movie-list'>
                    {movieList.map(peli => (
                        <div key={peli.id} className='movie-card'>
                            <img src={`https://image.tmdb.org/t/p/w500${peli.poster_path}`} alt={peli.title} />
                            <h2>{peli.title}</h2>
                            <p>{peli.overview}</p>
                        </div>
                    ))}

                </div>
            }
        </div>
    )
}


