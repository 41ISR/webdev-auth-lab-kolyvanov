import { Link } from 'react-router-dom'

const ItemCard = ({ id, imageUrl, status, title, description, price, highestBid, bidCount, username }) => {
    return (
        <Link to={`/item/${id}`} className="item-card">
            <img src={imageUrl} className="item-image" />
            <div className="item-content">
                <span className="status-badge status-active">{status}</span>
                <h3 className="item-title">{title}</h3>
                <p className="item-description">{description}</p>
                <div className="item-footer">
                    <div>
                        <div className="item-price">{price} ₽</div>
                        <div className="bid-info">
                            {highestBid}
                            <span className="bid-count">{bidCount}</span>
                        </div>
                    </div>
                    <div className="item-meta">
                        <span className="item-seller">Продавец: {username}</span>
                    </div>
                </div>
            </div>
        </Link>
    )
}

export default ItemCard
