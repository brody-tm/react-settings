import './switch.css'
import Slider from './Slider';

function General() {
    return (
        <div>
            <div className="SettingsSectionHeader">{'>'} General</div>

            <div className="Setting">
                <div className="SettingHeader">Theme</div>
                <div className="SettingOption">
                    <span>Light</span>
                    <Slider />
                    <span>Dark</span>
                </div>
                <hr/>
            </div>
            <div className="Setting">
                <div className="SettingHeader">Cookies</div>
                <div className="SettingOption">
                    <span>Disabled</span>
                    <Slider />
                    <span>Enabled</span>
                </div>
                <hr/>
            </div>
            <div className="Setting">
                <div className="SettingHeader">Desktop Notifications</div>
                <div className="SettingOption">
                    <span>Disabled</span>
                    <Slider />
                    <span>Enabled</span>
                </div>
            </div>
        </div>
    )
}

export default General;