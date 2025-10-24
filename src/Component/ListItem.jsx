import Cart from "./Cart"


const ListItem = () => {
  return (
    <div id="listitem">
        <ul>
            <li><i className="fa-solid fa-briefcase"></i>Swiggy Corporate</li>
            
            <li><i className="fa-solid fa-magnifying-glass "></i>Search</li>
            <li><i className="fa-solid fa-envelope-open "></i>Offers <sup>New</sup></li>
            <li><i className="fa-brands fa-hire-a-helper"></i>Help</li>
            <li><i className="fa-solid fa-user"></i>Sign in</li>
            <li>
                <Cart/>
            </li>
        </ul>
    </div>
  )
}

export default ListItem