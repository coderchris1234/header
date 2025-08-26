import { useState } from "react";
import ShowNav from "./ShowNavbar";
import "./HeaderStyle.css";
import { MdMenuOpen } from "react-icons/md";
import { MdCancel } from "react-icons/md";
import react from "../assets/react.svg";

const Header1 = () => {
  const [Show, setShow] = useState(false);
  return (
    <>
      <header className="Header_Container">
        <div className="header_name">
          <h1>CoderChris</h1>
          <img src={react} alt="" />
        </div>
        <nav className="nav_container">
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </nav>
        <div className="btn_container">
          <button>Sign Up</button>
          <button>Login</button>
          <div onClick={() => setShow(!Show)} className="menu_open">
            {Show ? <MdCancel size={30} /> : <MdMenuOpen size={30} />}
          </div>
          <div className="search_Show">{Show ? <ShowNav /> : null}</div>
        </div>
      </header>
    </>
  );
};

export default Header1;
