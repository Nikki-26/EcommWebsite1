import CartList from "./CartList";

export default function Addtocart(props) {
  let { fruit, CartItems } = props;

  function handleAddClick(fruit) {
    props.onClick(fruit);
  }

  function incrementonClick(fruit) {
    props.onaddClick(fruit);
  }

  function decrementonClick(fruit) {
    props.onsubClick(fruit);
  }
  return (
    <div className="row">
      <span className="text-danger h2 ">Your Cart List</span>
      <br />
      {CartItems.map((e, index) => (
        <CartList
          fruit={e}
          onClick={handleAddClick}
          onaddClick={incrementonClick}
          onsubClick={decrementonClick}
          key={index}
          index={index}
        />
      ))}
    </div>
  );
  console.log(fruit);
  console.log(CartItems);
}
