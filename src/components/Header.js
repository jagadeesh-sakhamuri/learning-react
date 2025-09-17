import {LOGO_URL} from "../utils/constants"



const Header = ()=>{
    return(
    <div className="header">
        <div className="logo-container">
            <img className="logo" src={LOGO_URL} alt="Logo"></img>
        </div>
        <div className="nav-items">
            <ul>
                <li>Home</li>
                <li>About</li>
                <li>Contact</li>
                <li>login</li>
            </ul>
        </div>
    </div>
    );
};


export default Header;