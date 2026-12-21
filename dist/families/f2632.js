import {createElement} from "react";
import {LinearEnergyWifiSlash} from "../icons/LinearEnergyWifiSlash.js";
const styles={linear:LinearEnergyWifiSlash};
function WifiSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {WifiSlash};
