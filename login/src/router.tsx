import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomeLayout from "./layouts/HomeLayout";
import Home from "./views/home/Home";
import Register from "./views/auth/Register";
import Login from "./views/auth/Login";


export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<HomeLayout />}>
          <Route index element={<Home />} path="/"/>
        </Route>

        <Route element={<Register />} path="/register"/>
        <Route element={<Login />} path="/login"/>
      </Routes>
    </BrowserRouter>
  );
}