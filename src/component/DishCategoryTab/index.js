import './index.css'

const DishCategoryTab = props => {
  const {categoryTabs, onChangeActiveTab, isActive} = props
  const {menuCategory, menuCategoryId} = categoryTabs

  const onclickActiveTab = () => {
    onChangeActiveTab(menuCategoryId)
  }

  const activeButton = isActive ? 'category-button active' : 'category-button'

  return (
    <li className="category-list-type">
      <button type="button" className={activeButton} onClick={onclickActiveTab}>
        {menuCategory}
      </button>
    </li>
  )
}

export default DishCategoryTab
