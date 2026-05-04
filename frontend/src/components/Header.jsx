import {Link} from 'react-router-dom'
import './Header.css'

function Header(){
    return (
        <header className="header">
            <nav className="navigation">
                <Link to='/' className="navigation-link">Главная</Link>
                <Link to='/projects' className="navigation-link">Проекты</Link>
                <Link to='/contact' className="navigation-link">Контакты</Link>
            </nav>
        </header>
        )
    }

export default Header