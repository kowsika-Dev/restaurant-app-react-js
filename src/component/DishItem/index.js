import './index.css'

const DishItem = props => {
  const {dishItemDetails, count, onDecreaceCount, onIncreaseCount} = props
  const {
    dishId,
    dishName,
    dishPrice,
    dishImage,
    dishCurrency,
    dishCalories,
    dishDescription,
    dishAvailability,
    dishType,
    addonCat,
  } = dishItemDetails

  const onClickIncreaseButton = () => {
    onIncreaseCount(dishId)
  }

  const onClickDecreaseButton = () => {
    onDecreaceCount(dishId)
  }

  return (
    <li className="list-type">
      <div className="card-container">
        <div className="heading-contianer">
          <div className={`box ${dishType === 1 ? 'non-veg-type' : ''}`}>
            <p className={`circle ${dishType === 1 ? 'non-veg-type' : ''}`} />
          </div>
          <div>
            <h1 className="dish-name">{dishName}</h1>
            <p className="currency">
              {dishCurrency} {dishPrice}
            </p>

            <p className="description">{dishDescription}</p>

            {dishAvailability ? (
              <div className="button-container">
                <button
                  data-testid="decrement"
                  type="button"
                  className="decre-button"
                  onClick={onClickDecreaseButton}
                >
                  -
                </button>

                <p data-testid="active-count" className="count">
                  {count}
                </p>

                <button
                  data-testid="increment"
                  type="button"
                  className="incre-button"
                  onClick={onClickIncreaseButton}
                >
                  +
                </button>
              </div>
            ) : (
              <p>Not available</p>
            )}

            {addonCat && addonCat.length > 0 ? (
              <p className="customization-text">Customizations available</p>
            ) : (
              ''
            )}
          </div>
        </div>

        <div className="image-calories-container">
          <p className="dish-calories">{dishCalories} calories</p>
          <img src={dishImage} className="dish-image" alt={dishName} />
        </div>
      </div>
    </li>
  )
}

export default DishItem
