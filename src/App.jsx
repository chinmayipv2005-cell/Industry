import { useEffect } from "react";
import { useState } from "react";
import { Routes, Route } from "react-router-dom";


import PreHeader from "./components/PreHeader";
import Header from "./components/Header";
import Banner from "./components/Banner";
import About from "./components/About";
import Industries from "./components/Industries";
import WhyChoose from "./components/WhyChoose";
import Hero from "./components/Hero";
import Clients from "./components/Clients";
import Footer from "./components/Footer";

import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";

import AdminPage from "./pages/AdminPage";
import AdminLogin from "./admin/AdminLogin";
import AddProduct from "./admin/AddProduct";
import ProductList from "./admin/ProductList";
import ContactList from "./admin/ContactList";

import OperationsPage  from "./pages/OperationsPage";
import ProductPortfolio from "./pages/ProductPortfolio";
import WhySajjan from "./pages/WhySajjan";

import NewProducts from "./pages/NewProducts";


function App() {

useEffect(() => {
    fetch("http://localhost:5000/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: "Chinmayi",
        email: "test@gmail.com"
      })
    })
    .then(res => res.text())
    .then(data => console.log(data));
  }, []);

const [formData, setFormData] = useState({
  name: "",
  email: "",
  subject: "",
  phone: "",
  message: ""
});

const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  });
};

const handleSubmit = (e) => {
  e.preventDefault();

  fetch("http://localhost:5000/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(formData)
  })
    .then(res => res.text())
    .then(data => {
      console.log(data);
      alert("Message Sent Successfully");
    })
    .catch(err => console.log(err));
};

  return (
    <>
      <PreHeader />
      <Header />
      

      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
              <Banner />
              <About />
              <Industries />
              <WhyChoose />
              <Hero />
              <Clients />
            </>
          }
        />

        {/* About Page */}
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />

        <Route path="/admin" element={<AdminPage />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/add" element={<AddProduct />} />
        <Route path="/admin/products" element={<ProductList />} />
        <Route path="/admin/contacts" element={<ContactList />} />

        <Route path="/operations" element={<OperationsPage />} />
        <Route path="/products" element={<ProductPortfolio />} />
        <Route path="/whySajjan" element={<WhySajjan />} />

        <Route path="/products" element={<NewProducts />} />
        
      </Routes>
         
      <Footer />
    </>
  );
}

export default App;
