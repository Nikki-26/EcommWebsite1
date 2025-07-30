import { useState } from "react";

export default function Adminview(props) {
  let { fruit } = props;

  function editonClick(fruit) {
    // let list = [...fruit];
    // list.qty++;
    // seteachFruit(list);
    props.oneditClick(fruit);
  }

  function deleteonClick(fruit) {
    // let list = [...fruit];
    // list.qty--;
    // seteachFruit(list);
    props.ondeleteClick(fruit);
  }
  return (
    <div>
      <div className="container  my-3">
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
            <div className="row">
              <div className="col-4">
                <button
                  className="btn  btn-block"
                  id="edit"
                  onClick={() => editonClick(fruit)}
                >
                  <img
                    src="public/images/edit.png"
                    alt=""
                    className="img-fluid"
                  />
                </button>{" "}
              </div>
              <div className="col-4">{""}</div>
              <div className="col-4">
                <button
                  className="btn btn-block"
                  id="delete"
                  onClick={() => deleteonClick(fruit)}
                >
                  {" "}
                  <img
                    src="public/images/delete.png"
                    alt=""
                    className="img-fluid"
                  />
                </button>{" "}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
