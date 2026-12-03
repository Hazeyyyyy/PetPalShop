import { Link } from 'react-router-dom';
import { PawPrint } from 'lucide-react';

const Header = () => {
    return (
        <header className="header">
            <Link to="/" className="logo">
                <PawPrint size={28} />
                <span>PetPalShop</span>
            </Link>

            <p>Your pet's happy place!</p>
        </header>
    );
};

export default Header;