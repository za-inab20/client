import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useDispatch, useSelector } from "react-redux";
import {
  addProduct,
  deleteProduct,
  deleteUser,
} from "../Features/AdminSlice";

function Admin() {
  const dispatch = useDispatch();

  const users = useSelector((state) => state.admin.users);
  const products = useSelector((state) => state.admin.products);
  const orders = useSelector((state) => state.admin.orders);

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");

  const handleAddProduct = () => {
    if (title === "" || price === "") {
      alert("Please fill all fields");
      return;
    }

    dispatch(
      addProduct({
        title,
        price,
      })
    );

    setTitle("");
    setPrice("");
  };

  return (
    <div className="container mt-5">
      <h1
        className="text-center mb-5 fw-bold"
        style={{ color: "#b56828" }}
      >
        Admin Dashboard
      </h1>

      {/* Statistics */}
      <div className="row g-4 mb-5">
        <div className="col-md-4">
          <div className="card shadow text-center p-4">
            <h3>Users</h3>
            <h2>{users.length}</h2>
            <p>Total Registered Users</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow text-center p-4">
            <h3>Products</h3>
            <h2>{products.length}</h2>
            <p>Total Products</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow text-center p-4">
            <h3>Orders</h3>
            <h2>{orders.length}</h2>
            <p>Total Orders</p>
          </div>
        </div>
      </div>

      {/* Add Product */}
      <div className="card shadow p-4 mb-5">
        <h3 className="mb-4">Add Product</h3>

        <input
          className="form-control mb-3"
          placeholder="Product Name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="form-control mb-3"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <button
          className="btn"
          style={{
            backgroundColor: "#b56828",
            color: "white",
          }}
          onClick={handleAddProduct}
        >
          Add Product
        </button>
      </div>

      {/* Products List */}
      <div className="card shadow p-4 mb-5">
        <h3 className="mb-4">Products List</h3>

        {products.length === 0 ? (
          <p>No products found.</p>
        ) : (
          <ul className="list-group">
            {products.map((item, index) => (
              <li
                key={index}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                <div>
                  {item.title} - OMR {item.price}
                </div>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() =>
                    dispatch(deleteProduct(index))
                  }
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Users List */}
      <div className="card shadow p-4 mb-5">
        <h3 className="mb-4">Users List</h3>

        {users.length === 0 ? (
          <p>No users found.</p>
        ) : (
          <ul className="list-group">
            {users.map((user, index) => (
              <li
                key={index}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                <div>
                  {user.uname} - {user.email}
                </div>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() =>
                    dispatch(deleteUser(index))
                  }
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Orders */}
      <div className="card shadow p-4 mb-5">
        <h3 className="mb-4">Orders</h3>

        {orders.length === 0 ? (
          <p>No orders yet.</p>
        ) : (
          <ul className="list-group">
            {orders.map((order, index) => (
              <li
                key={index}
                className="list-group-item"
              >
                {order.title} - OMR {order.price}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default Admin;