import { Outlet, Link, NavLink } from "react-router-dom";

function SettingsMenu() {
    return (
      <div className="SettingsMenu">
        <div className="TopLeft Quadrant">
            <div className="ProfileText"><Link to="/">← Home</Link></div>
        </div>

        <div className="TopRight Quadrant">
            <div className="SettingsText">Settings</div>
        </div>

        <div className="BottomLeft Quadrant">
            <ul className="SettingsNav">
                <li><NavLink to="general">General</NavLink></li>
                <li><NavLink to="account">Account</NavLink></li>
                <li><NavLink to="apikeys">API Keys</NavLink></li>
                <li><NavLink to="plugins">Plug-ins</NavLink></li>
            </ul>
        </div>

        <div className="BottomRight Quadrant">
            <Outlet />
        </div>
      </div>
    );
}
export default SettingsMenu;
