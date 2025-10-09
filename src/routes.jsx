import React from "react";
import { Routes, Route } from "react-router-dom";

//All Pages
import Home from "@/homePage";
import AboutUs from "@/About_us.jsx";
import Destination from "@/Destination.jsx";
import Packages from "@/Packages.jsx";
import Gallery from "./Gallery";
import Contact from "./Contact";
import Login from "@/Admin/Login.jsx";
import Dashboard from "@/Admin/Dashboard.jsx";
import Admin_Tour_Packge_Card from "@/Admin/Admin_Tour_Packge_Card.jsx";
import Admin_Edit_Tour_Package from "@/Admin/Admin_Edit_Tour_Package.jsx";
import Admin_AddAttraction from "./Admin/Admin_AttractionAdd_Page.jsx";
import A_package from "@/Admin/Admin_Tour_Package.jsx";
import Admin_Attraction_Card from "./Admin/Admin_Attraction_Cards.jsx";
import Admin_EditAttraction from "./Admin/Admin_Attraction_Edit.jsx";
import AdminBlogCreate from "./Admin/Admin_CreateBlog.jsx";
import Admin_Blog_Cards from "./Admin/Admin_BlogsCards";
import AdminBlogEdit from "./Admin/Admin_BlogEdit.jsx";
import Admin_Contact from "@/Admin/Admin_Contact_Page.jsx";
import Admin_Profile from "@/Admin/Admin_Profile_Page.jsx";

import ProtectedRoute from "@/ProtectedRoute.jsx";

function AppRoutes() {
  return (
    <Routes>
      {/*open accesible pages*/}
      <Route path="/" element={<Home />} />

      <Route path="/AboutUs" element={<AboutUs />} />
      <Route path="/Destination" element={<Destination />} />
      <Route path="/Packages" element={<Packages />} />
      <Route path="/Gallery" element={<Gallery />} />
      <Route path="/Contact" element={<Contact />} />

      {/* Login Route (accessible only if not logged in) */}
      <Route
        path="/admin-login"
        element={
          !localStorage.getItem("admin_token") ? <Login /> : <Dashboard />
        }
      />

      {/*Protected Route Section*/}
      <Route
        path="/admin-dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      {/* Package Management (cards) */}
      <Route
        path="/admin-packcards"
        element={
          <ProtectedRoute>
            <Admin_Tour_Packge_Card />
          </ProtectedRoute>
        }
      />

      {/* Package Edit (cards) */}
      <Route
        path="/admin-editcards/:id"
        element={
          <ProtectedRoute>
            <Admin_Edit_Tour_Package />
          </ProtectedRoute>
        }
      />

      {/*Attraction & Experienc adding page */}
      <Route
        path="/admin-attraction"
        element={
          <ProtectedRoute>
            <Admin_AddAttraction />
          </ProtectedRoute>
        }
      />

      {/*Attraction & Experienc cards */}
      <Route
        path="/admin-attraction/cards"
        element={
          <ProtectedRoute>
            <Admin_Attraction_Card />
          </ProtectedRoute>
        }
      />

      {/* Package Edit Attraction Cards */}
      <Route
        path="/admin-editattraction/:id"
        element={
          <ProtectedRoute>
            <Admin_EditAttraction />
          </ProtectedRoute>
        }
      />

      {/* Blog Creation Page */}
      <Route
        path="/admin-create-blogs"
        element={
          <ProtectedRoute>
            <AdminBlogCreate />
          </ProtectedRoute>
        }
      />

      {/* All Blogs  Page */}
      <Route
        path="/admin-all-blogs"
        element={
          <ProtectedRoute>
            <Admin_Blog_Cards />
          </ProtectedRoute>
        }
      />
      {/*Blogs Edit  Page */}
      <Route
        path="/admin-edit-blogs/:id"
        element={
          <ProtectedRoute>
            <AdminBlogEdit />
          </ProtectedRoute>
        }
      />

      {/*Contact Page */}
      <Route
        path="/admin-contact"
        element={
          <ProtectedRoute>
            <Admin_Contact />
          </ProtectedRoute>
        }
      />

      {/*Profile Page */}
      <Route
        path="/admin-profile"
        element={
          <ProtectedRoute>
            <Admin_Profile />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin-packages"
        element={
          <ProtectedRoute>
            <A_package />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
export default AppRoutes;
