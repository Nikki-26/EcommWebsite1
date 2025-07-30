import Product from "./Product";

export default function ProductPage(props) {
  let { fruitList } = props;
  let {index}=props;

  // console.log(fruitList);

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
    <div className="row">
      {fruitList.map((e, index) => (
        <Product
          onClick={handleAddClick}
          onaddClick={incrementonClick}
          onsubClick={decrementonClick}
          key={index}
          index={index}
          fruit={e}
        />
      ))}
    </div>
  );
}
