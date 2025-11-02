import React from "react";
import { Link } from "react-router-dom";
import "./navbar.css";
const navbar = () => {
    return (
        <>
            <div className="mainnav" style={{ display: 'flex' }}>

                <span><h2 className="matia">Matias</h2></span>
                <ul className="ulist">
                    <li><Link className="alist" to="/">Home</Link></li>
                    <li><Link className="alist" to="/About">About</Link></li>
                    <li><Link className="alist" to="/Work">Work</Link></li>
                    <li><Link to="/Services" className="alist">Services</Link></li>
                    <li><Link to="/Testimonal" className="alist">Testimonal</Link></li>
                    <li><Link to="/contact" className="alist">Contact</Link></li>
                </ul>
                <button className="talkbutton">LET'S TALK</button>
            </div>
        </>
    )
}
export default navbar;