import {Component} from 'react'

import Loader from 'react-loader-spinner'

import Header from '../Header'

import DishCategoryTab from '../DishCategoryTab'
import DishItem from '../DishItem'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  failure: 'FAILURE',
  success: 'SUCCESS',
  in_progress: 'INPROGRESS',
}

class Home extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    data: [],
    activeTabId: null,
    restaurantName: '',
  }

  componentDidMount() {
    this.getdata()
  }

  getdata = async () => {
    this.setState({apiStatus: apiStatusConstants.in_progress})

    const apiUrl =
      'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details'

    const options = {
      method: 'GET',
    }

    const response = await fetch(apiUrl, options)

    if (response.ok) {
      const fetchData = await response.json()

      const tableMenuList = fetchData[0].table_menu_list
      const restaurantName = fetchData[0].restaurant_name

      const updatedMenuData = tableMenuList.map(each => ({
        categoryDishes: each.category_dishes.map(dishes => ({
          dishId: dishes.dish_id,
          dishName: dishes.dish_name,
          dishPrice: dishes.dish_price,
          dishImage: dishes.dish_image,
          dishCurrency: dishes.dish_currency,
          dishCalories: dishes.dish_calories,
          dishDescription: dishes.dish_description,
          dishAvailability: dishes.dish_Availability,
          dishType: dishes.dish_type,
          addonCat: dishes.addonCat,
          quantity: 0,
        })),
        menuCategory: each.menu_category,
        menuCategoryId: each.menu_category_id,
        menuCategoryImage: each.menu_category_image,
      }))

      this.setState({
        data: updatedMenuData,
        restaurantName,
        activeTabId: updatedMenuData[0].menuCategoryId,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  onChangeActiveTab = activeTabId => {
    this.setState({activeTabId})
  }

  onIncrement = dishId => {
    this.setState(prevState => ({
      data: prevState.data.map(eachCategory => ({
        ...eachCategory,
        categoryDishes: eachCategory.categoryDishes.map(eachDish => {
          if (eachDish.dishId === dishId) {
            return {...eachDish, quantity: eachDish.quantity + 1}
          }
          return eachDish
        }),
      })),
    }))
  }

  onDecrement = dishId => {
    this.setState(prevState => ({
      data: prevState.data.map(eachCategory => ({
        ...eachCategory,
        categoryDishes: eachCategory.categoryDishes.map(eachDish => {
          if (eachDish.dishId === dishId && eachDish.quantity > 0) {
            return {...eachDish, quantity: eachDish.quantity - 1}
          }
          return eachDish
        }),
      })),
    }))
  }

  renderSuccessView = () => {
    const {data, activeTabId} = this.state

    const activeCategoryId = data.find(
      eachCategory => eachCategory.menuCategoryId === activeTabId,
    )

    const dishesToDisplay = activeCategoryId
      ? activeCategoryId.categoryDishes
      : []

    return (
      <>
        <div>
          <ul className="tab-list">
            {data.map(eachCategory => (
              <DishCategoryTab
                categoryTabs={eachCategory}
                key={eachCategory.menuCategoryId}
                onChangeActiveTab={this.onChangeActiveTab}
                isActive={eachCategory.menuCategoryId === activeTabId}
              />
            ))}
          </ul>
        </div>
        <div>
          <ul>
            {dishesToDisplay.map(eachItem => (
              <DishItem
                dishItemDetails={eachItem}
                key={eachItem.dishId}
                count={eachItem.quantity}
                onIncreaseCount={this.onIncrement}
                onDecreaceCount={this.onDecrement}
              />
            ))}
          </ul>
        </div>
      </>
    )
  }

  renderLoaderView = () => (
    <div data-testid="loader">
      <Loader type="ThreeDots" height="50" width="50" color="#0b69ff" />
    </div>
  )

  renderApiStatus = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderSuccessView()
      case apiStatusConstants.failure:
        return <h1>Failed to load...</h1>
      case apiStatusConstants.in_progress:
        return this.renderLoaderView()
      default:
        return null
    }
  }

  render() {
    const {data, restaurantName} = this.state

    let totalCount = 0
    data.forEach(category => {
      category.categoryDishes.forEach(dish => {
        totalCount += dish.quantity
      })
    })

    return (
      <div>
        <Header count={totalCount} restaurantName={restaurantName} />
        {this.renderApiStatus()}
      </div>
    )
  }
}

export default Home
