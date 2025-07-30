import { useState } from "react";

export default function Product(props) {
  let { fruit } = props;

  // console.log(fruit);

  // let [fruit, seteachFruit] = useState(fruit);

  function handleAddClick(fruit) {
    // let list = [...fruit];
    // list.qty++;
    // seteachFruit(list);
    props.onClick(fruit);
  }

  function incrementonClick(fruit) {
    // let list = [...fruit];
    // list.qty++;
    // seteachFruit(list);
    props.onaddClick(fruit);
  }

  function decrementonClick(fruit) {
    // let list = [...fruit];
    // list.qty--;
    // seteachFruit(list);
    props.onsubClick(fruit);
  }
  return (
    <div className="container col-3 my-3">
      <div className="myborder mx-auto  my-auto p-3 ">
        <div>
          <img
            className="img-fluid"
            src={`public/images/${fruit.image}`}
            alt=""
          />
        </div>
        <div>
          {fruit.name} Discount = {fruit.discount}%
        </div>
        <div>
          Rs.
          <span className="text-decoration-line-through">
            {" "}
            {fruit.discount > 0 ? fruit.mrp : ""}
          </span>{" "}
          {fruit.discount > 0
            ? fruit.mrp - (fruit.mrp * fruit.discount) / 100
            : fruit.mrp}{" "}
          Per {fruit.unit}
        </div>

        <div className="p-2">
          {fruit.inStock ? (
            fruit.qty == 0 && (
              <button
                className="bg-primary"
                onClick={() => handleAddClick(fruit)}
              >
                Add to Cart
              </button>
            )
          ) : (
            <button>Out of Stock</button>
          )}
          {fruit.qty != 0 && (
            <div className="row">
              <div className="col-4">
                <button
                  className="btn btn-primary btn-block"
                  id="-"
                  onClick={() => decrementonClick(fruit)}
                >
                  -
                </button>{" "}
              </div>
              <div className="col-4">Qty: {fruit.qty}</div>
              <div className="col-4">
                <button
                  className="btn btn-primary btn-block"
                  id="+"
                  onClick={() => incrementonClick(fruit)}
                >
                  +
                </button>{" "}
              </div>
              <div className="mrp mx-auto my-3">
                Total.{" "}
                {(fruit.mrp - (fruit.mrp * fruit.discount) / 100) * fruit.qty}/-
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
