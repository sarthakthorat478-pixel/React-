import "./Adminpage.css";

const Adminpage = () => {
  return (
    <div className="admin">
      <h1>Admin Dashboard 🛠️</h1>

      <div className="admin-grid">
        <div className="admin-box">
          <h3>Total Users</h3>
          <p>245</p>
        </div>

        <div className="admin-box">
          <h3>Total Orders</h3>
          <p>1,024</p>
        </div>

        <div className="admin-box">
          <h3>Total Revenue</h3>
          <p>₹ 89,450</p>
        </div>

        <div className="admin-box">
          <h3>Manage Products</h3>
          <button>Add Product</button>
        </div>
      </div>
    </div>
  );
};

export default Adminpage;