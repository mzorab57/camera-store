
import { Outlet } from "react-router-dom";
import Footer from "./footer/Footer";
import Navbar from "./Navbar/Navbar";

const Main = () => {


  return (  
    <>

      <Navbar />
      <main className="Main">
        <Outlet />
      </main>
        <Footer />
        </>
    
  );
};

export default Main;