import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Home from "./Components/Home";
import Login from "./Pages/Login";
import ForgotPassword from "./Pages/ForgotPassword";
import AddProduct from "./Components/AddProduct";
import ListProduct from "./Components/ListProduct";
import Admin from "./Pages/Admin";
import AIBusiness from "./Pages/AIBusiness";
import OrderManagement from "./Components/OrderManagement";
import CustomerFeedback from "./Components/CustomerFeedback";

function App() {
  return (
    <div className="rb-admin-shell min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow min-w-0">
        <Routes>
          {/* Admin Dashboard */}
          <Route path="/" element={<Home />} />

          {/* Authentication Pages */}
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* Admin Features */}
          <Route path="/admin" element={<Admin />} />
          <Route path="/ai-business" element={<AIBusiness />} />
          <Route path="/addproduct" element={<AddProduct />} />
          <Route path="/listproduct" element={<ListProduct />} />
          <Route path="/ordermanagement" element={<OrderManagement />} />
          <Route path="/customerfeedback" element={<CustomerFeedback />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
