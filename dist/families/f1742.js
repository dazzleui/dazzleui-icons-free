import {createElement} from "react";
import {LinearAlertWifiExclamation} from "../icons/LinearAlertWifiExclamation.js";
const styles={linear:LinearAlertWifiExclamation};
function WifiExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {WifiExclamation};
