import Adminview from "./Adminview";

export default function AdminProductPage(props) {
  let { fruitList } = props;
  let { index } = props;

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
  function handleAdditems() {
    props.onAdditemsClick();
  }

  return (
    <div>
      <div className="row">
        <div className="d-flex justify-content-center ">
          <button
            className="btn btn-danger p-2 my-3"
            onClick={handleAdditems}
            id="add"
          >
            Add items to list
          </button>
        </div>

        <br />
        {fruitList.map((e, index) => (
          <div className="col-3 " key={index}>
            <Adminview
              oneditClick={editonClick}
              ondeleteClick={deleteonClick}
              key={index}
              index={index}
              fruit={e}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
