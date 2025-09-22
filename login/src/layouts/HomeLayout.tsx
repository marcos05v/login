import { Outlet } from "react-router-dom";
import Header from "../components/header/Header";

export default function HomeLayout() {
  return (
    <>
      <Header />

      <div className="mx-auto lg:max-w-7xl md:max-w-xl ">
        <Outlet />
      </div>


    </>
  );
}