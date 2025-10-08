import React, { useEffect, useState } from "react";
import axios from "axios";
import { NavLink } from "react-router";

import './App.css'
import {  Routes, Route } from "react-router";
import Home from "./Home";
import Posts from "./Posts";
import PostDetail from "./PostDetail";
import Errorpage from "./Errorpage";
import Dashhome from "./Dashboard/Dashhome";
import { Users } from "./Dashboard/Users";
import DashPosts from './Dashboard/Posts';
import Protectedroute from "./Dashboard/ProtectedRoute";
import Layout from "./Dashboard/Layout/Layout";
import { ToastContainer, toast } from 'react-toastify';
import Loginform from './cruduser/Loginform';
import Registerform from './cruduser/Registerform';
import Updatepass from './cruduser/Updatepass';
import Deleteform from './cruduser/Deleteform';
import Page2 from "./lesson6/contextapf/Page2";

function App() {


  return (
    <>

           <ToastContainer
          
          position="top-center"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
  />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/posts" element={<Posts />} />
        <Route path="/posts/:id" element={<PostDetail />} />
        <Route path="/dashboard" element={<Protectedroute><Layout /></Protectedroute>} >
          <Route index element={<Dashhome />} />
          <Route path="home" element={<Dashhome />} />
          <Route path="users" element={<Users />} />
          <Route path="posts" element={<DashPosts />} />
        </Route>
        
        <Route path="/register" element={<Registerform />} />
        <Route path="/login" element={<Loginform />} />
        <Route path="/updatepass" element={<Updatepass />} />
        <Route path="/deleteuser" element={<Deleteform />} />


        <Route path="*" element={<Errorpage />} />
        <Route path="/page2" element={<Page2 />} />
      </Routes>

    </>
  )
}

export default App
