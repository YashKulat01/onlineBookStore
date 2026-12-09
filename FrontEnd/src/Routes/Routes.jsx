import { createBrowserRouter, Navigate } from "react-router-dom";
import Layout from "../Layout/Layout";
import Home from "../Pages/Home/Home";
import Categories from "../Pages/Categories/Categories";
import Auth from "../Pages/Auth/Auth";
import Cart from "../Pages/Cart/Cart";
import Checkout from "../Pages/Checkout/Checkout";
import About from "../Pages/About/About";
import Contact from "../Pages/Contact/Contact";
import Order from "../Pages/Orders/Orders";
import Admin from "../admin/Admin";
import AddBook from "../admin/Pages/add/Add";
import BookList from "../admin/Pages/list/List";
import AdminOrders from "../admin/Pages/Orders/Orders";

export const routes = createBrowserRouter([
    {
        path: "",
        element: <Layout />,
        children: [
            { path: "/", element: <Home /> },
            { path: "/categories", element: <Categories /> },
            { path: "/login", element: <Auth mode="login" /> },
            { path: "/register", element: <Auth mode="register" /> },
            { path: "/cart", element: <Cart /> },
            { path: "/checkout", element: <Checkout /> },
            { path: "/about", element: <About /> },
            { path: "/contact", element: <Contact /> },
            { path: "/orders", element: <Order /> },
        ]
    },
    {
        path: "/admin",
        element: <Admin />,
        children: [
            { index: true, element: <Navigate to="/admin/books" replace /> },
            { path: "books/new", element: <AddBook /> },
            { path: "books", element: <BookList /> },
            { path: "orders", element: <AdminOrders /> },
        ],
    }
]);