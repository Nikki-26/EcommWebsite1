import { useEffect, useState } from "react";
import ProductPage from "./ProductPage";
import axios from "axios";
import NavbarButton from "./NavbarButton";
import Signupform from "./Signupform";
import Loginform from "./Loginform";
import Addtocart from "./Addtocart";
import AdminProductPage from "./AdminProductPage";
import AdminProductForm from "./AdminProductForm";
import { collection, addDoc } from "firebase/firestore";
import { db } from "./firebase";
import { getDocs } from "firebase/firestore";

export default function Ecomm() {
  // async function handleAddProduct(products) {
  //   let s = {
  //     name: "pomegranete",
  //     image: "pomegranete.jpg",
  //     mrp: "600",
  //     discount: "10",
  //     unit: "kg",
  //     qty: 0,
  //     inStock: "yes",
  //   };

  //   const docRef = await addDoc(collection(db, "products"), s);
  //   console.log("Document written with ID: ", docRef.id);
  // }
  // async function GetFruits() {
  //   const response = await getDocs(collection(db, "products"));
  //   let list = [];
  //   response.forEach((doc) => {
  //     let obj = { ...doc.data() };
  //     obj.id = doc.id;
  //     list.push(obj);
  //     // console.log(doc.id, " => ", doc.data());
  //   });
  //   setPlist(list);
  // }
  // useEffect(() => {
  //   // getDataFromServer();
  //   GetFruits();
  //   // AddFruit();
  // }, []);
  // async function showAllRecordsInConsole() {
  //   const response = await getDocs(collection(db, "products"));
  //   let fruitItems = [];
  //   response.forEach((doc) => {
  //     // doc.data() is never undefined for query doc snapshots
  //     let obj = { ...doc.data() };
  //     obj.id = doc.id; // Add the document ID to the object
  //     fruitItems.push(obj);

  //     // console.log(doc.id, " => ", doc.data());
  //   });
  //   console.log(fruitItems);
  // }
  // let pList = [
  //   {
  //     id: "2",
  //     name: "Alphanso Mango",
  //     image: "mango.jpg",
  //     unit: "doz",
  //     mrp: "500",
  //     discount: "20",
  //     inStock: true,
  //     qty: 0,
  //     type: "Organic",
  //     finalPrice: 540,
  //   },
  //   {
  //     id: "4",
  //     name: "Apple",
  //     image: "apple.jpg",
  //     unit: "kg",
  //     mrp: "200",
  //     discount: 7,
  //     inStock: true,
  //     qty: 0,
  //     type: "Non-Organic",
  //     finalPrice: 186,
  //   },
  //   {
  //     id: "5",
  //     name: "Anjeer",
  //     image: "anjeer.jpg",
  //     unit: "kg",
  //     mrp: 100,
  //     discount: 0,
  //     inStock: true,
  //     qty: 0,
  //     type: "Organic",
  //   },
  //   {
  //     id: "6",
  //     name: "Strawberry",
  //     image: "strawberry.jpg",
  //     unit: "kg",
  //     mrp: 200,
  //     discount: 20,
  //     inStock: true,
  //     qty: 0,
  //     type: "Non-Organic",
  //   },
  //   {
  //     id: "7",
  //     name: "Papaya",
  //     image: "papaya.jpg",
  //     unit: "kg",
  //     mrp: 50,
  //     discount: 15,
  //     inStock: true,
  //     qty: 0,
  //     type: "Organic",
  //   },
  //   {
  //     id: "8",
  //     name: "Cherry",
  //     image: "cherry.jpg",
  //     unit: "kg",
  //     mrp: 300,
  //     discount: 5,
  //     inStock: true,
  //     qty: 0,
  //     type: "Non-Organic",
  //   },
  //   {
  //     id: "9",
  //     name: "Chikoo",
  //     image: "Chikoo.jpg",
  //     unit: "kg",
  //     mrp: 60,
  //     discount: 5,
  //     inStock: false,
  //     qty: 0,
  //     type: "Organic",
  //   },
  //   {
  //     id: "10",
  //     name: "Kiwi",
  //     image: "Kiwi.jpg",
  //     unit: "piece",
  //     mrp: 20,
  //     discount: 0,
  //     inStock: false,
  //     qty: 0,
  //     type: "Non-Organic",
  //   },
  //   {
  //     id: "11",
  //     name: "Orange",
  //     image: "orange.jpg",
  //     unit: "kg",
  //     mrp: 200,
  //     discount: 10,
  //     inStock: true,
  //     qty: 0,
  //     type: "Non-Organic",
  //   },
  //   {
  //     id: "12",
  //     name: "Pear",
  //     image: "pear.jpg",
  //     unit: "kg",
  //     mrp: "250",
  //     discount: 7,
  //     inStock: true,
  //     qty: 0,
  //     type: "Non-Organic",
  //     finalPrice: 186,
  //   },
  //   {
  //     id: "13",
  //     name: "Pineapple",
  //     image: "pineapple.jpg",
  //     unit: "piece",
  //     mrp: "80",
  //     discount: "0",
  //     inStock: true,
  //     qty: 0,
  //     type: "Non-Organic",
  //     finalPrice: 90,
  //   },
  //   {
  //     id: "14",
  //     name: "Pomegranete",
  //     image: "pomegranete.jpg",
  //     unit: "kg",
  //     mrp: 200,
  //     discount: 5,
  //     inStock: true,
  //     qty: 0,
  //     type: "Non-Organic",
  //   },
  //   {
  //     id: "15",
  //     name: "Sitaphal",
  //     image: "sitaphal.jpg",
  //     unit: "kg",
  //     mrp: 100,
  //     discount: 10,
  //     inStock: true,
  //     qty: 0,
  //     type: "Organic",
  //   },
  //   {
  //     id: "16",
  //     name: "Watermelon",
  //     image: "watermelon.jpg",
  //     unit: "piece",
  //     mrp: 80,
  //     discount: 50,
  //     inStock: true,
  //     qty: 0,
  //     type: "Organic",
  //   },
  //   {
  //     id: "17",
  //     name: "Sweetlime",
  //     image: "sweetlime.jpg",
  //     unit: "kg",
  //     mrp: 200,
  //     discount: 5,
  //     inStock: true,
  //     qty: 0,
  //     type: "Non-Organic",
  //   },
  //   {
  //     id: "18",
  //     name: "Peach",
  //     image: "peach.jpg",
  //     unit: "kg",
  //     mrp: 200,
  //     discount: 10,
  //     inStock: false,
  //     qty: 0,
  //     type: "Non-Organic",
  //   },
  //   {
  //     id: "19",
  //     name: "Dragon",
  //     image: "dragon.jpg",
  //     unit: "piece",
  //     mrp: 60,
  //     discount: 0,
  //     inStock: true,
  //     qty: 0,
  //     type: "Non-Organic",
  //   },
  // ];
  let url = "http://localhost:3000/pList";
  let [fruitList, setFruitList] = useState([]);
  let [view, setview] = useState("productpage");
  let [user, setUser] = useState(null);
  let [ADDToCart, setADDToCart] = useState([]);
  let [CartItems, setCartItems] = useState([]);

  let [adminView, setAdminView] = useState("");
  let [fruittobeedit, setfruittobeedit] = useState("");

  // let [pList, setpList] = useState([]);

  useEffect(() => {
    //check localstorage for user
    let user = window.localStorage.getItem("user");
    user = user ? JSON.parse(user) : null;
    setUser(user ? user : null);
    if (!user) {
      setview("productpage");
      console.log(view);
    } else {
      if (user.role === "admin") {
        setview("adminproductpage");
      } else if (user.role === "user") {
        setview("productpage");
      }
    }

    getDataFromServer();
  }, []);
  async function getDataFromServer() {
    let response = await axios(url);
    let list = response.data;
    setFruitList(list);
    console.log(list);
  }

  function handleAddClick(fruit) {
    let temp = [...fruitList];
    let index = temp.indexOf(fruit);
    temp[index].qty++;
    ADDToCart.push(fruit);

    console.log(ADDToCart);
    setFruitList(temp);
    let templist = [...CartItems, fruit];
    setCartItems(templist);
    // let temp = fruitList.map((e,i)=>{
    //   if(e.id==fruit.id){
    //     e.qty++;
    //   }
    //   return e;
    // })
    // setFruitList(temp);
  }

  let total = ADDToCart.map((e, index) => {
    let s = (e.mrp - (e.mrp * e.discount) / 100) * e.qty;
    console.log(s);
    return s;
  });

  // let a=total.forEach((e,index)=>e)
  let sum = 0;
  for (let i = 0; i < total.length; i++) {
    sum = sum + total[i];
    console.log(sum);
  }

  function incrementonClick(fruit) {
    // let c = { ...fruit };
    // c.qty++;
    // c.total = c.mrp * c.qty;
    // setFruitList(c);

    let temp = [...fruitList];
    let index = temp.indexOf(fruit);
    temp[index].qty++;
    temp.total = temp.mrp * temp.qty;
    // console.log(temp);
    setFruitList(temp);
  }

  function decrementonClick(fruit) {
    // let d = { ...fruit };
    // d.qty--;
    // d.total = d.mrp * d.qty;
    // setFruitList(d);

    let temp = [...fruitList];
    let index = temp.indexOf(fruit);
    temp[index].qty--;
    temp.total = temp.mrp * temp.qty;
    // console.log(temp);
    setFruitList(temp);
    if (temp[index].qty == 0) {
      let templist = CartItems.filter((e, i) => e.id != fruit.id);
      setCartItems(templist);
    }
  }
  function editonClick(fruit) {
    // let list = [...fruit];
    setAdminView("edit");
    setfruittobeedit(fruit);
    setview("AdminProductForm");
    console.log(fruit);
  }
  function deleteonClick(fruit) {
    axios.delete("http://localhost:3000/pList/" + fruit.id);
    let list = fruitList.filter((e, i) => e.id != fruit.id);
    setFruitList(list);
    console.log(fruit);
  }

  function handleLogin() {
    setview("Login");
    console.log(view);
  }
  function handleSignup() {
    setview("Signup");
    console.log(view);
  }
  function handleLogo() {
    if (user && user.role === "admin") {
      setview("adminproductpage");
    } else {
      setview("productpage");
    }
  }
  function handleLogout() {
    setview("productpage");
    setUser(null);
    window.localStorage.removeItem("user");
    console.log("logout");
  }
  function handleLoginFormSubmit(user) {
    console.log("user");
    //write down in local storage
    window.localStorage.setItem("user", JSON.stringify(user));
    console.log(user);
    // check role
    if (user.role === "admin") {
      setview("adminproductpage");
    } else if (user.role === "user") {
      setview("productpage");
    }

    setUser(user);
    console.log(user);
  }
  // function handleCancelsignup() {
  //   setview("productpage");
  // }
  function handleCartClick() {
    setview("Addtocart");
    console.log(view);
  }

  function handleAdditems() {
    setview("AdminProductForm");
    setAdminView("add");
  }
  function handleFormSubmit() {
    // alert("signup Successful");
    setview("Login");
  }
  return (
    <>
      {/* <div>
        <button className="btn btn-primary my-20" onClick={handleAddProduct}>
          Add fruit to list
        </button>
      </div> */}
      <NavbarButton
        onloginClick={handleLogin}
        onsignClick={handleSignup}
        onlogoClick={handleLogo}
        onlogoutClick={handleLogout}
        onCartClick={handleCartClick}
        sum={sum}
        fruit={fruitList}
        user={user}
        CartItems={CartItems}
      />
      <div className="container" style={{ marginTop: "130px" }}>
        {/* <div>
          <button
            className="btn btn-primary my-20 mx-1"
            onClick={handleAddProduct}
          >
            Add fruit to list
          </button>
        </div>
        <div>
          <button
            className="btn btn-primary my-20 mx-1"
            onClick={showAllRecordsInConsole}
          >
            Show all records in console
          </button>
        </div> */}

        {view == "productpage" && (
          <ProductPage
            onClick={handleAddClick}
            onaddClick={incrementonClick}
            onsubClick={decrementonClick}
            fruitList={fruitList}
          />
        )}
        {view == "adminproductpage" && (
          <AdminProductPage
            onAdditemsClick={handleAdditems}
            oneditClick={editonClick}
            ondeleteClick={deleteonClick}
            fruitList={fruitList}
          />
        )}
        {view == "Login" && (
          <Loginform onLoginFormSubmit={handleLoginFormSubmit} />
        )}
        {view == "Signup" && (
          <Signupform onSignupFormSubmit={handleFormSubmit} />
        )}

        {view == "Addtocart" && (
          <Addtocart
            CartItems={CartItems}
            onClick={handleAddClick}
            onaddClick={incrementonClick}
            onsubClick={decrementonClick}
          />
        )}
        {view == "AdminProductForm" && (
          <AdminProductForm
            adminView={adminView} // or "edit" as needed
            product={fruittobeedit}
            onProductAddFormSubmit={getDataFromServer}
            onProductEditFormSubmit={getDataFromServer}
          />
        )}
      </div>
    </>
  );
}
