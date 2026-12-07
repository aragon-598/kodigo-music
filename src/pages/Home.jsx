import { Link } from 'react-router-dom'

function Home() {
  return (
    <section className="panel">
      <h2>Tu musica en un solo lugar</h2>
      <p>
        Revisa canciones, crea tu biblioteca y arma una playlist rapida sin complicarte.
      </p>
      <div className="home-actions">
        <Link className="btn" to="/biblioteca">
          Ir a biblioteca
        </Link>
        <Link className="btn alt" to="/playlist">
          Ir a playlist
        </Link>
      </div>
    </section>
  )
}

export default Home
