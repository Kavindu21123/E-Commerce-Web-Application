import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import ForgotPassword from './ForgotPassword';
import ResetPassword from './ResetPassword';
import Login from './Login';
import Register from './Register';
import EmailVerified from './EmailVerified';
import Home from './Home';
import Profile from './Profile';
import SearchBar from './SearchBar';  // Adjust path if necessary
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import AddProductForm from './components/AddProductForm';
import ConfirmModal from './components/ConfirmModal';
import EditProductModal from './components/EditProductModal';
import CartModal from './components/CartModal';



export default function App() {
  const [userInfo, setUserInfo] = useState(null);
  const [accessToken, setAccessToken] = useState('');
  const [message, setMessage] = useState('');
  const [loginSuccess, setLoginSuccess] = useState(false);
  const [loadingUserInfo, setLoadingUserInfo] = useState(true);  // ✅ Loading state
  const [loading, setLoading] = useState(true);
  const [showProfile, setShowProfile] = useState(false);
  



  const handleLogin = (token, refreshToken, role) => {
  console.log('Access Token:', token);
  setAccessToken(token);
  setLoginSuccess(true);
  localStorage.setItem('accessToken', token);

  const tokenParts = token.split('.')[1];
  const decodedPayload = JSON.parse(window.atob(tokenParts));

  setUserInfo({
    id: decodedPayload.id,
    role: decodedPayload.role
  });

  setMessage('Login successful!');
  fetchProtectedData(token);

  if (decodedPayload.role === 'admin') {
    window.location.href = '/admin-dashboard';
  } else if (decodedPayload.role === 'user') {
    window.location.href = '/user-dashboard';
  } 
};




  const fetchProtectedData = async (token) => {
    try {
      const res = await fetch('http://localhost:5000/api/protected', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (!res.ok) throw new Error('Failed to fetch protected data');

      const data = await res.json();
      setMessage(data.message);
    } catch (err) {
      setMessage('Error fetching protected data');
    }
  };

  


  const handleLogout = () => {
  setAccessToken('');
  setUserInfo(null);
  setMessage('');
  setShowProfile(false);   // hide modal on logout
  localStorage.removeItem('accessToken');
  console.log('Logged out!');
  window.location.href = '/login';
};


const handleProductClick = (product) => {
  setSelectedProduct(product);
  setShowModal(true);
};

const handleCloseModal = () => {
  setShowModal(false);
  setSelectedProduct(null);
};




  useEffect(() => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    setAccessToken(token);

    try {
      const tokenParts = token.split('.')[1];
      const decodedPayload = JSON.parse(window.atob(tokenParts));

      setUserInfo({
        id: decodedPayload.id,
        role: decodedPayload.role
      });

      fetchProtectedData(token);
    } catch (err) {
      console.error('Token decoding error', err);
      setUserInfo(null);
    }
  }
  
  // ✅ ALWAYS set loading to false at the end
  setLoading(false);
}, []);







  useEffect(() => {
    if (loginSuccess) {
      const timer = setTimeout(() => {
        setLoginSuccess(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [loginSuccess]);


  




 if (loading) {
  return <div>Loading...</div>;
}

  return (
    <>
      

      <Router>
        <nav style={{ position: 'absolute', top: '10px', right: '10px', display: 'flex', gap: '10px' }}>
          {!accessToken ? (
            <>
              <NavLink to="/home" style={{color:'white'}}>Home</NavLink>
              <NavLink to="/login" style={{color:'white'}}>Login</NavLink>
              <NavLink to="/register" style={{color:'white'}}>Register</NavLink>
            </>
          ) : (
            
            <button onClick={handleLogout}>Logout</button>
          )}
        </nav>

        <Routes>
  <Route path="/" element={<Navigate to="/home" />} />
  <Route path="/home" element={<Home />} />

  <Route
    path="/login"
    element={
      !accessToken ? (
        <Login onLogin={handleLogin} />
      ) : userInfo?.role === 'admin' ? (
        <Navigate to="/admin-dashboard" />
      ) : (
        <Navigate to="/user-dashboard" />
      )
    }
  />

  <Route
    path="/register"
    element={
      !accessToken ? (
        <Register onRegisterSuccess={() => window.location.href = '/login'} />
      ) : (
        <Navigate to="/home" />
      )
    }
  />

  <Route
    path="/admin-dashboard"
    element={
      userInfo?.role === 'admin' ? (
        <AdminDashboard onShowProfile={() => setShowProfile(true)} />
      ) : (
        <Navigate to="/unauthorized" />
      )
    }
  />

  <Route
    path="/user-dashboard"
    element={
      userInfo?.role === 'user' ? (
        <UserDashboard onShowProfile={() => setShowProfile(true)} />
      ) : (
        <Navigate to="/unauthorized" />
      )
    }
  />

  <Route path="/verified" element={<EmailVerified />} />
  <Route path="/forgot-password" element={<ForgotPassword />} />
  <Route path="/reset-password/:token" element={<ResetPassword />} />

  <Route path="/unauthorized" element={<Unauthorized />} />
</Routes>


{showProfile && (
  <div style={{
    position: 'fixed',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    zIndex: 999
  }}>
    <Profile userInfo={userInfo} onClose={() => setShowProfile(false)} />
  </div>
)}




      </Router>



    </>
  );
}

function ProtectedView({ message, userInfo }) {
  return (
    <div>
      <h2>Protected Data:</h2>
      <p>{message}</p>
      {userInfo && (
        <>
          <p><strong>User ID:</strong> {userInfo.id}</p>
          <p><strong>Role:</strong> {userInfo.role}</p>
        </>
      )}
    </div>
  );
}

function AdminDashboard({ onShowProfile }) {
  return (
    <DashboardBase
      role="admin"
      onShowProfile={onShowProfile}
    />
  );
}

function UserDashboard({ onShowProfile }) {
  return (
    <DashboardBase
      role="user"
      onShowProfile={onShowProfile}
    />
  );
}





function Unauthorized() {
  return <h2>🚫 Unauthorized Access</h2>;
}


function DashboardBase({ role, onShowProfile }) {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [editProduct, setEditProduct] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [orders, setOrders] = useState([]);
  const [showOrders, setShowOrders] = useState(false);


  const accessToken = localStorage.getItem("accessToken");
  const refreshToken = localStorage.getItem("refreshToken");

  const fetchWithAutoRefresh = async (url, options = {}) => {
    let res = await fetch(url, {
      ...options,
      headers: {
        ...(options.headers || {}),
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
    });

    if (res.status === 403 || res.status === 401) {
      // try refresh token
      const refreshRes = await fetch("http://localhost:5000/api/refresh-token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: refreshToken }),
      });

      if (!refreshRes.ok) throw new Error("Token refresh failed");

      const { accessToken: newAccessToken } = await refreshRes.json();
      localStorage.setItem("accessToken", newAccessToken);

      // retry original request
      res = await fetch(url, {
        ...options,
        headers: {
          ...(options.headers || {}),
          Authorization: `Bearer ${newAccessToken}`,
        },
      });
    }

    return res;
  };


  useEffect(() => {
  if (role === 'admin') {
    const fetchOrders = async () => {
      const token = localStorage.getItem('accessToken');
      const res = await fetch('http://localhost:5000/api/orders', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await res.json();
      setOrders(data);
    };

    fetchOrders();
  }
}, [role]);


  useEffect(() => {
    fetchWithAutoRefresh("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error fetching products", err));
  }, []);

  const handleSearch = (query) => {
    setSearchQuery(query.toLowerCase());
    console.log(`${role} Search:`, query);
  };

  const handleProductUpdate = async (updatedProduct) => {
    try {
      const res = await fetchWithAutoRefresh(
        `http://localhost:5000/api/products/${updatedProduct._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedProduct),
        }
      );

      if (!res.ok) throw new Error("Failed to update product");

      const updated = await res.json();
      setProducts((prev) => prev.map((p) => (p._id === updated._id ? updated : p)));
      setEditProduct(null);
    } catch (err) {
      console.error(err);
      alert("Error updating product");
    }
  };

  const confirmDelete = (productId) => {
    setSelectedProductId(productId);
    setShowConfirm(true);
  };

  const handleDelete = async () => {
    try {
      const res = await fetchWithAutoRefresh(
        `http://localhost:5000/api/products/${selectedProductId}`,
        {
          method: "DELETE",
        }
      );

      if (res.ok) {
        setProducts((prev) => prev.filter((p) => p._id !== selectedProductId));
      } else {
        const errorText = await res.text();
        alert("Failed to delete: " + errorText);
      }
    } catch (err) {
      console.error("Delete error:", err);
      alert("Error deleting product");
    } finally {
      setShowConfirm(false);
      setSelectedProductId(null);
    }
  };

  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item._id === product._id);
      if (existing) {
        return prev.map((item) =>
          item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  const handleRemoveFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item._id !== productId));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>PREMIUM SHOES AND LEATHERS</h2>

      <div style={{
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  backgroundColor: '#f5f5f5',
  padding: '10px 20px',
  borderRadius: '8px',
  marginBottom: '20px'
}}>
  <SearchBar onSearch={handleSearch} />

  <div style={{ display: 'flex', gap: '10px' }}>
    <button
      onClick={() => setShowCart(true)}
      style={{
        padding: "8px 14px",
        backgroundColor: "#4CAF50",
        color: "white",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer"
      }}
    >
      View Cart 🛒
    </button>

    <button
      onClick={onShowProfile}
      style={{
        padding: "8px 14px",
        backgroundColor: "#007bff",
        color: "white",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer"
      }}
    >
      View Profile
    </button>
  </div>
</div>


      {role === "admin" && (
        <button
          onClick={() => setShowAddForm(true)}
          style={{
            marginBottom: "20px",
            padding: "10px 15px",
            fontSize: "14px",
            cursor: "pointer",
          }}
        >
          + Add Product
        </button>



      )}

      {role === 'admin' && (
  <button
    onClick={() => setShowOrders(!showOrders)}
    style={{
      padding: '10px 15px',
      fontSize: '14px',
      marginLeft: '10px',
      backgroundColor: 'orange',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer'
    }}
  >
    {showOrders ? 'Hide Orders' : 'View Orders'}
  </button>
)}



      <div style={{
  display: 'grid',
  gridTemplateColumns: 'repeat(4, 1fr)',  
  gap: '150px',
  rowGap:'30px',
  marginTop: '60px'
}}>

        {products

            .filter(product =>
    product.name.toLowerCase().includes(searchQuery)
  )

        
        .map((product) => (
          <ProductCard
            key={product._id}
            product={product}
            role={role}
            onClick={setSelectedProduct}
            onEdit={(p) => setEditProduct(p)}
            onDelete={() => confirmDelete(product._id)}
          />
        ))}
      </div>



          {showOrders && (
  <div style={{ marginTop: '20px' }}>
    <h3>🧾 Orders</h3>
    {orders.length === 0 ? (
      <p>No orders yet.</p>
    ) : (
      orders.map((order) => (
        <div key={order._id} style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '10px' }}>
          <p><strong>Email:</strong> {order.email}</p>
          <p><strong>Total:</strong> ${order.total}</p>
          <p><strong>Status:</strong> {order.status}</p>
          <p><strong>Products:</strong></p>
          <ul>
            {order.products.map((item, idx) => (
              <li key={idx}>
                {item.name} x {item.quantity} - ${item.price * item.quantity}
              </li>
            ))}
          </ul>
        </div>
      ))
    )}
  </div>
)}



      {showConfirm && (
        <ConfirmModal
          message="Are you sure you want to delete this item?"
          onConfirm={handleDelete}
          onCancel={() => setShowConfirm(false)}
        />
      )}

      {showAddForm && (
  <div style={{
    position: 'fixed',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 999,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  }}>
    <AddProductForm
      accessToken={accessToken}
      onClose={() => setShowAddForm(false)}
      onProductAdded={(newProduct) => setProducts((prev) => [...prev, newProduct])}
    />
  </div>
)}


      {editProduct && (
        <EditProductModal
          product={editProduct}
          onClose={() => setEditProduct(null)}
          onSave={handleProductUpdate}
        />
      )}

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {showCart && (
        <CartModal
          cartItems={cartItems}
          onClose={() => setShowCart(false)}
          onRemoveFromCart={handleRemoveFromCart}
          setCartItems={setCartItems}
        />
      )}
    </div>
  );
}

