import { Link } from 'react-router-dom'
import { useUserStore } from '../store/useUserStore'

const NavBar = () => {

    const session = useUserStore(state => state.session)

    return (
        <div className="container">
            <header>
                <nav>
                    <a href="/" className="logo">
                        🛒 Маркетплейс
                    </a>

                    <ul className="nav-links" id="guest-nav">
                        <li>
                            <Link to={'/'}>Домой</Link>
                        </li>
                        {!session ? (
                            <li>
                                <Link to={'/login'}>Войти</Link>
                            </li>
                        ) : (
                            <>
                                <li>
                                    <Link to={'/create-item'}>Создать товар</Link>
                                </li>
                                <li>
                                    <Link to={'/bids'}>Мои ставки</Link>
                                </li>
                                <li>
                                    <Link to={'/logout'}>Выйти</Link>
                                </li>
                            </>
                        )}
                    </ul>
                </nav>
            </header>
        </div>
    )
}

export default NavBar
