import React from "react";
import "./home.css";
import About from "../ABOUT/about";
import Services from "../Services/services";
import Work from "../WORK/work";

const Home = () => {
  return (
    <>

      <nav className="navbar">
        <h3 className="navlogo">envato</h3><h3 className="navlogo2">market</h3>
        <button className="navbutton">Buy Now</button>
      </nav>

      {/* <ul className="lists">
          <li  className="compbutton"><a className="alist" href="#"> HOME</a></li>
        <li className="compbutton"> <a className="alist" href="#"> ABOUT</a> </li>
        <li className="compbutton"> <a className="alist" href="#"> WORK</a> </li>
        <li className="compbutton"> <a className="alist" href="#"> SERVICES</a> </li>
        <li className="compbutton"> <a className="alist" href="#"> TESTIMONAL</a></li>
        <li className="compbutton"> <a className="alist" href="#"> BLOG</a> </li>
        <li className="compbutton"> <a className="alist" href="#"> CONTACT</a></li>
      </ul> */}




      <div className="mainbody">
        <p className="mainpara">Currently available for freelance <br />
          wordwide</p>
        <hr className="hrp" />
        <h1 className="mainhead">Creative Visual </h1>
        <h1 className="deshead">DESIGNER</h1>
        <marquee behavior="" direction="right" >UI/UX - Mobile Designer
          Mobile Application - Wev Design - Website Design & Logo
        </marquee>
      </div>
      <About />
      <Services />
      <Work />


    </>
  )
}
export default Home;