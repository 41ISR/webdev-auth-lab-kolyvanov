import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Input from '../components/Input'
import Button from '../components/Button'
import { api } from '../api/api'
import { getErrorMessage } from '../utils/getErrorMessage'
import { useUserStore } from '../store/useUserStore'
import { useItemStore } from '../store/useItemStore'

const ItemDetail = () => {

    const { id } = useParams()
    const navigate = useNavigate()
    const session = useUserStore(state => state.session)
    const getItems = useItemStore(state => state.getItems)
    const [item, setItem] = useState(null)
    const [bids, setBids] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState(null)

    const loadBids = () => {
        return api.getItemBids(id)
            .then((data) => setBids(data))
            .catch((error) => console.error(error))
    }

    useEffect(() => {
        api.getItem(id)
            .then((data) => setItem(data))
            .catch((err) => setError(getErrorMessage(err)))
            .finally(() => setIsLoading(false))
    }, [id])

    useEffect(() => {
        loadBids()
    }, [id])

    const handleBid = async (e) => {
        e.preventDefault()
        setError('')

        const form = e.target
        const amount = Number(form.bidInput.value)

        try {
            await api.createBid({id, amount})
            form.reset()
            const data = await api.getItem(id)
            setItem(data)
            await loadBids()
        } catch (err) {
            setError(getErrorMessage(err))
        }
    }

    const handleDelete = async () => {
        try {
            await api.deleteItems(id)
            await getItems()
            navigate('/')
        } catch (err) {
            setError(getErrorMessage(err))
        }
    }

    if (isLoading) return <div className="container">Загрузка...</div>
    if (!item) return <div className="container">{error}</div>

    return (
        <div className="container">
            <Link to={'/'}>← Вернуться к списку товаров</Link>

            <div className="item-detail">
                <div className="item-header">
                    <div>
                        <img
                            src={item.imageUrl}
                            alt="Товар"
                            className="item-image-large"
                        />
                    </div>

                    <div className="item-info">
                        <span className="item-status">{item.status}</span>

                        <h1 className="item-title-large">{item.title}</h1>

                        <div className="item-seller-info">
                            <div className="seller-avatar">
                                {item.username.slice(0, 2).toUpperCase()}
                            </div>
                            <div className="seller-details">
                                <div className="seller-name">
                                    {item.username}
                                </div>
                                <div className="seller-date">
                                    {new Date(item.createdAt).toLocaleString("ru-RU")}
                                </div>
                            </div>
                        </div>

                        <div className="item-description-full">
                            {item.description}
                        </div>

                        <div className="price-section">
                            <div className="starting-price">
                                Начальная цена: {item.price} ₽
                            </div>
                            <div className="current-price">
                                {item.highestBid ?? item.price} ₽
                            </div>
                            <div className="highest-bid">
                                Текущая ставка: {item.highestBid ?? "ставок нет"}
                            </div>

                            {error && <div className="alert alert-error active">{error}</div>}

                            <form className="bid-form" onSubmit={handleBid}>
                                <Input
                                    type="number"
                                    name="bidInput"
                                    className="bid-input"
                                    placeholder="Введите вашу ставку"
                                    min={item.highestBid ?? item.price}
                                    step="100"
                                />
                                <Button type="submit" className="btn-bid">
                                    Сделать ставку
                                </Button>
                            </form>

                            {session?.user?.id === item.userId &&
                                <button onClick={handleDelete} className="btn-delete">
                                    Удалить товар
                                </button>
                            }
                        </div>
                    </div>
                </div>

                <div className="bids-section">
                    <div className="bids-header">
                        <h2 className="bids-title">История ставок</h2>
                        <span className="bids-count">{bids.length}</span>
                    </div>

                    <div className="bids-list">
                        {bids.map((bid, index) => (
                            <div className={index === 0 ? "bid-item highest-bid-item" : "bid-item"} key={bid.id}>
                                <div className="bid-user">
                                    <div className="bid-avatar">
                                        {bid.username.slice(0, 2).toUpperCase()}
                                    </div>
                                    <div className="bid-details">
                                        <span className="bid-username">{bid.username}</span>
                                        <span className="bid-time">
                                            {new Date(bid.createdAt).toLocaleString("ru-RU")}
                                        </span>
                                    </div>
                                    {index === 0 && <span className="highest-badge">🏆 Лидирует</span>}
                                </div>
                                <div className="bid-amount">{bid.amount} ₽</div>
                            </div>
                        ))}
                    </div>

                    {bids.length === 0 &&
                        <div className="no-bids">Ставок пока нет</div>
                    }
                </div>
            </div>
        </div>
    )
}

export default ItemDetail
