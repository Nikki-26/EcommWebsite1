import axios from "axios";
import { useState } from "react";

export default function Signupform(props) {
  let [user, setUser] = useState({});
  function handletextChange(event) {
    let u = { ...user };
    u[event.target.name] = event.target.value;
    setUser(u);
  }
  async function addUsertoBackEnd(user) {
    let response = await axios.post("http://localhost:3000/users", user);
    alert("User added successfully");
    pro;
  }
  async function checkUserExist(user) {
    let response = await axios("http://localhost:3000/users");
    let data = await response.data;

    let filteredData = data.filter((e, index) => e.emailid == user.emailid);
    if (filteredData.length == 1) {
      alert("User already exists");
    } else {
      addUsertoBackEnd(user);
    }
  }
  async function handleFormSubmit(event) {
    // add user at the backend
    // event.preventDefault();
    // console.log(user);
    // addUsertoBackEnd();
    props.onSignupFormSubmit(event);
    event.preventDefault();
    let formdata = new FormData(event.target);
    let user = {};
    for (let data of formdata) {
      user[data[0]] = data[1];
    }
    user["role"] = "user";
    checkUserExist(user);
  }

  // function handleCancelsignup() {
  //   props.onCancel();
  // }

  return (
    <div className="mt-4">
      <form onSubmit={handleFormSubmit}>
        {/* row starts */}
        <div className="row w-75 mx-auto bg-primary p-3 text-white">
          <div className="col-6 text-end my-2">Enter user-name:</div>
          <div className="col-6 text-start my-2">
            <input
              type="text"
              name="username"
              value={user.username}
              onChange={handletextChange}
              required
            />
          </div>
          <div className="col-6 text-end my-2">Enter email-id:</div>
          <div className="col-6 text-start my-2">
            <input
              type="email"
              name="emailid"
              value={user.emailid}
              onChange={handletextChange}
              required
            />
          </div>
          <div className="col-6 text-end my-2">Enter password:</div>
          <div className="col-6 text-start my-2">
            <input
              type="password"
              name="password"
              value={user.password}
              onChange={handletextChange}
              required
            />
          </div>
          <div className="offset-6 col-6 text-start">
            <button className="btn btn-secondary mx-1" type="submit">
              Submit
            </button>

            {/* <button className="btn btn-secondary" type="reset">
              Cancel
            </button> */}
          </div>
        </div>
        {/* row ends */}
      </form>
    </div>
  );
}
