import React from 'react'
import { movies } from './data.js'
import { useState } from 'react'

const Movies = () => {
  const [movieList, setMovieList] = useState(movies)

  const filterByCategory = (cat) =>{
    setMovieList(movies.filter((data)=>data.category == cat))
  }

  return (
    <>
    
    {/* Header Section Buttons */}
      <div className='my-3' style={{ width: '1000px', margin: 'auto' }}>
        <div className='mx-auto text-center'>
          <button onClick={()=>setMovieList(movies)} type="button" className="btn btn-outline-primary mx-3 mx">All</button>
          <button onClick={()=>filterByCategory("Action")} type="button" className="btn btn-outline-primary mx-3 mx">Action</button>
          <button onClick={()=>filterByCategory("Thriller")} type="button" className="btn btn-outline-light mx-3 mx">Thriller</button>
          <button onClick={()=>filterByCategory("Animation")} type="button" className="btn btn-outline-info mx-3 mx">Animation</button>
          <button onClick={()=>filterByCategory("Horror")} type="button" className="btn btn-outline-warning mx-3 mx">Horror</button>
          <button onClick={()=>filterByCategory("Drama")} type="button" className="btn btn-outline-info mx-3 mx">Drama</button>
          <button onClick={()=>filterByCategory("Sci-Fi")} type="button" className="btn btn-outline-light mx-3 mx">Sci-Fi</button>
          {/* <button type="button" className="btn btn-outline-dark mx-3 mx">Dark</button>  I am gonna use this button later on to switch to dark and light mode*/}
        </div>
      </div>

      {/* Rest of the page */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexWrap: 'wrap',
        // gap: '2rem',
        textAlign: 'center',
        width: '1300px',
        // backgroundColor:'yellow', We used this just to check what was happening in the background
        margin: 'auto',
        marginTop: '1.5rem'
      }} >
        {movieList.map((data) => <div key={data.id} style={{ maxWidth: '280px', textAlign: 'center' }}>
          <div style={{ padding: '10px' }} className="hover_effect">
            <img src={data.poster_path} alt="" style={{ width: '200px', height: '280px', borderRadius: '10px', border: '1px solid yellow' }} />
          </div>
          <h5>{data.title}</h5>
        </div>)}
      </div>
    </>
  )
}

export default Movies