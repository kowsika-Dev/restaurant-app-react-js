import {IoCartOutline} from 'react-icons/io5'
import './index.css'

const Header = props => {
  const {count, restaurantName} = props
  return (
    <>
      <div className="header-container">
        <h1 className="uni-heading">{restaurantName}</h1>
        <div className="order-icon-container">
          <h1 className="order-heading">My Orders</h1>
          <IoCartOutline className="cart-icon" />
          <span className="cart-count">{count}</span>
        </div>
      </div>
      <div>
        <hr className="line" />
      </div>
    </>
  )
}

export default Header
