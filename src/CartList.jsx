export default function CartList(props) {
  let { fruit } = props;
  function incrementonClick(fruit) {
    props.onaddClick(fruit);
  }

  function decrementonClick(fruit) {
    props.onsubClick(fruit);
  }
  return (
    <div className="container my-3 col-8 ">
      <div className=" row myborder mx-auto my-auto p-3">
        <div className="block1 col-md-4 ">
          <div className="h2">Quantity</div>
          <br />
          <br />
          <div className="h3">{fruit.qty}</div>
        </div>
        <div className="block2 col-4 ">
          <div className="h2">Product</div>
          <br />
          <img
            className="img-fluid"
            src={`/images/${fruit.image}`}
            alt={fruit.name}
          />
          <div className="h3">
            {fruit.name} <br />
          </div>
        </div>

        {/* <div>
          {fruit.name} Discount = {fruit.discount}%
        </div> */}

        <div className="block3 col-md-4">
          <div className="h2">Total </div>
          <br />
          <br />
          {/* <span className="text-decoration-line-through">
            {fruit.discount > 0 ? fruit.mrp : ""}
          </span>{" "} */}
          <div className="h3">
            {" "}
            Rs.
            {(fruit.mrp - (fruit.mrp * fruit.discount) / 100) * fruit.qty}
          </div>

          {/* <div className="h3">
            {fruit.discount > 0
              ? fruit.mrp - ((fruit.mrp * fruit.discount) / 100) * fruit.qty
              : fruit.mrp * fruit.qty}{" "}
            Rs.
          </div> */}
          {/* Per {fruit.unit} */}
        </div>

        {/* <div className="p-2">
          {fruit.inStock ? (
            fruit.qty === 0 && (
              <button className="btn btn-primary" onClick={onClick}>
                Add to Cart
              </button>
            )
          ) : (
            <span>Out of Stock</span>
          )}
        </div> */}

        {/* {fruit.qty > 0 && (
          <div className="d-flex justify-content-between">
            <button className="btn btn-dark" onClick={onaddClick}>
              +
            </button>
            <span>{fruit.qty}</span>
            <button className="btn btn-dark" onClick={onsubClick}>
              -
            </button>
          </div>
        )} */}
        {fruit.qty != 0 && (
          <div className="row">
            <div className="col-4">
              <button
                className="btn btn-dark btn-block"
                id="-"
                onClick={() => decrementonClick(fruit)}
              >
                -
              </button>{" "}
            </div>
            <div className="col-4">{"  "}</div>
            <div className="col-4">
              <button
                className="btn btn-dark btn-block"
                id="+"
                onClick={() => incrementonClick(fruit)}
              >
                +
              </button>{" "}
            </div>
            {/* <div className="mrp mx-auto my-3">
              Total.{" "}
              {(fruit.mrp - (fruit.mrp * fruit.discount) / 100) * fruit.qty}/-
            </div> */}
          </div>
        )}
      </div>
    </div>
  );
}
