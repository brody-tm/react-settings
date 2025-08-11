import './App.css';
import SettingsMenu from './SettingsMenu';
import General from "./General"
import Account from "./Account"
import APIKeys from "./APIKeys";
import Plugins from "./Plugins"
import Home from './Home';
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route index element={<Home />} />
          <Route path="settings" element={<SettingsMenu />}>
            <Route path="general" element={<General />} />
            <Route path="account" element={<Account />} />
            <Route path="apikeys" element={<APIKeys />} />
            <Route path="plugins" element={<Plugins />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
