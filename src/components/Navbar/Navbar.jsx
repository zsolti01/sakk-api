import { Link } from "react-router"
import './Navbar.css'

export default function Navbar() {
  return (
    <div className="navbar">
        <ul>
            <li><Link to="/">Főoldal</Link></li>
            <li><Link to="/jatekosok">Játékosok</Link></li>
            <li><Link to="/ujjatekos">Új játékos</Link></li>
        </ul>
    </div>
  )
}
