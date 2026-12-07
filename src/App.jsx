import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import { initialSongs } from './data/initialSongs'
import Home from './pages/Home'
import Library from './pages/Library'
import Playlist from './pages/Playlist'
import './App.css'

function App() {
  const [songs, setSongs] = useState(initialSongs)
  const [playlist, setPlaylist] = useState([])
  const [statusMessage, setStatusMessage] = useState('')

  function addSong(newSong) {
    const songToSave = {
      ...newSong,
      id: Date.now(),
    }
    setSongs((prev) => [songToSave, ...prev])
    setStatusMessage('Cancion agregada a biblioteca.')
  }

  function addToPlaylist(song) {
    const exists = playlist.some((item) => item.id === song.id)

    if (exists) {
      setStatusMessage('La cancion ya esta en tu playlist.')
      return
    }

    setPlaylist((prev) => [...prev, song])
    setStatusMessage('Cancion agregada a playlist.')
  }

  function removeFromPlaylist(songId) {
    setPlaylist((prev) => prev.filter((song) => song.id !== songId))
    setStatusMessage('Cancion removida de playlist.')
  }

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />

        {statusMessage && <p className="msg status">{statusMessage}</p>}

        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/biblioteca"
              element={
                <Library songs={songs} onAddSong={addSong} onAddToPlaylist={addToPlaylist} />
              }
            />
            <Route
              path="/playlist"
              element={<Playlist playlist={playlist} onRemoveSong={removeFromPlaylist} />}
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
