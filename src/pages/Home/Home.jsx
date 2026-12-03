import Navbar from '../../components/Navbar/Navbar'
import './Home.css'
import { Link } from "react-router"

export default function Home() {
  return (
    <div>
      <Navbar />
      <div className="home">
        <h1>Heló! Ez a főoldal</h1>
        <Link to="/jatekosok"><button>Tovább a játékosokhoz</button></Link>
      </div>
    </div>
  )
}
