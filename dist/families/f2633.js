import {createElement} from "react";
import {LinearEnergyWifiWeak} from "../icons/LinearEnergyWifiWeak.js";
const styles={linear:LinearEnergyWifiWeak};
function WifiWeak({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {WifiWeak};
