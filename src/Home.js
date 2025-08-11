import { Link } from "react-router-dom";

function Home() {
    return(
        <div>
            <h1>Home Page</h1>
            <div>
                <Link to="settings/general">Settings</Link>
            </div>
        </div>
        
    )
}

export default Home;