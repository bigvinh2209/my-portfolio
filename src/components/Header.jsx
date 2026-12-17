import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className="bg-blue-950 p-3 text-center">
      <p className="font-bold">Vinh Khang Diep</p>
      <nav className="mt-2 flex justify-center gap-3 text-blue-200">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/work">Work</Link>
        <Link to="/resume">Resume</Link>
      </nav>
    </header>
  )
}

export default Header
