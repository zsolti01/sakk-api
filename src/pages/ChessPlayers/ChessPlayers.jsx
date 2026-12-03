import Navbar from '../../components/Navbar/Navbar'
import './ChessPlayers.css'
import PlayerCard from '../../components/PlayerCard/PlayerCard'
import { useEffect, useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'

export default function ChessPlayers() {

  const [player, setPlayer] = useState([])

  useEffect(() => {
    fetch('https://chess.sulla.hu/chess').then(resp => resp.json()).then(data => setPlayer(data))
  }, [])

  return (
    <div className='players'>
      <Navbar />
      <div className="container mt-4">
        <h1 className="mb-4">Játékosok</h1>
          <div className="row">
            {player.map((item) => (
              <div className="col-md-4 mb-4" key={item.id}>
                <PlayerCard
                  name={item.name}
                  image_url={item.image_url}
                  birth_date={item.birth_date}
                  world_ch_won={item.world_ch_won}
                  profile_url={item.profile_url}
                />
              </div>
            ))}
          </div>
      </div>
    </div>
  )
}
