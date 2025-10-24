const Cart = () => {
  return (
    <div className="cartcontainer">
      <div className="cartbutton">
        <i className="fa-solid fa-cart-shopping">Cart</i>
        <div className="cartdrop">
          <h2>Cart Empty</h2>
          <p>
            Good food is always cooking! Go ahead, order some yummy items from the menu.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Cart;
