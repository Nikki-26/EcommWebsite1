export default function NavbarButton(props) {
  let { sum, user, CartItems } = props;
  console.log(user);
  function handleLogin() {
    props.onloginClick();
  }
  function handleSignup() {
    props.onsignClick();
  }
  function handleLogo() {
    props.onlogoClick();
  }
  function handleLogout() {
    props.onlogoutClick();
  }
  function handleCartClick() {
    if (user) {
      if (CartItems.length == 0) {
        alert("Your cart is empty");
      } else props.onCartClick();
    } else {
      alert("Login First");
    }
  }
  return (
    <div className="cart row fixed-top myborder">
      <div className="col-2 " onClick={handleLogo}>
        <img src="/images/logo.jpg" alt="" className="img-fluid " />
      </div>

      {!user && (
        <div className="col-4 mx-auto my-auto p-3">
          <button
            className="btn btn-primary mx-3 my-3 col-3 p-2"
            onClick={handleLogin}
          >
            Login
          </button>

          <button
            className="btn btn-primary mx-3 my-3 col-3 p-2"
            onClick={handleSignup}
          >
            SignUp
          </button>
        </div>
      )}
      {user && (
        <div className="col-5 mx-auto my-auto p-3">
          <span className="text-black h3 ">Welcome, {user.username}</span>
          <br />
          <br />
          <button
            className="btnlogout btn-primary  col-4 p-2 mx-2 my-2"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      )}
      <div className="col-4 addcart ">
        <div>
          <img
            src="/images/cart.jpeg"
            alt=""
            className="img-fluid col-2 my-3 "
            onClick={handleCartClick}
          />
        </div>
        <div>Total.{sum} </div>
        <div>qty. {CartItems.length} </div>
      </div>
    </div>
  );
}
