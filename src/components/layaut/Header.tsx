import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <header>
        <nav>
            <Link to="/">Inicio</Link>
            <Link to="/skills">Skills</Link>
            <Link to="/contacto">Contacto</Link>
        </nav>
        </header>
    );
};

export default Header;