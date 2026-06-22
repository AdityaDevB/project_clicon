import { FiHeadphones, FiHeart, FiInfo, FiRefreshCw, FiSearch, FiShoppingCart, FiUser } from "react-icons/fi";
import { FaTwitter, FaFacebook, FaPinterest, FaReddit, FaYoutube, FaInstagram, FaMapPin } from "react-icons/fa";
import { MdOutlineLocationOn } from "react-icons/md";
import "./globals.css";
import BreadCrumb from "@/components/BreadCrumb";


export const metadata = {
  title: "Clicon",
  description: "eCommerce Store",
};

export default function RootLayout({ children }) {
  return (
    <>
      <html lang="en">
        <body>
          <header>
            <div className = "TopBar">
              <div>
                Welcome to Clicon online eCommerce store. 
              </div>
              <div>
                <span className = "follow">
                  Follow us :                  
                  <FaTwitter />  <FaFacebook />  <FaPinterest/> <FaReddit /> <FaYoutube /> <FaInstagram />                                   
                </span> 
              </div>
               <div className="separator"></div>
              <div className ="op">
                <select id = "lang">
                  <option>Eng</option>
                  <option>Hin</option>
                  <option>Mal</option>
                </select>
                <select id ="lang">
                  <option>USD</option>
                  <option>INR</option>
                </select>
              </div>

            </div>
            <div className="sep"></div>
            <div className = "bar">
              <img src="/logo.png" width ={48} height ={48} />
              <p id = "main_head" >CLICON</p>
              <div className="SearchBar">
                <input type="text" placeholder="Search for anything...      "/>
                <FiSearch className="searchIcon"/>
              </div>
              <div className="LastIcon">
                <FiShoppingCart/>
                <FiHeart />
                <FiUser/>
              </div>
            </div>
            <div className="bottombar">
              <div>
                <select id="category">
                  <option>All Categories</option>
                </select>
              </div>
              <div id = "trackicon">                
                <p><MdOutlineLocationOn /> Track Order</p>                              
                <p><FiRefreshCw /> Compare</p>               
                <p><FiHeadphones /> Customer Support</p>                
                <p><FiInfo /> Help</p>
              </div>
            </div>
            <div className="RouteName">
              <BreadCrumb />
            </div>
          </header>
          <div className ="Child">
            {children}
          </div>
          <footer className="footer">
            <div >
            </div>
          </footer>
        </body>
      </html>
    </>
  );
}
