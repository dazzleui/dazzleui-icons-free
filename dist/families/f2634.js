import {createElement} from "react";
import {LinearEnergyWifi} from "../icons/LinearEnergyWifi.js";
const styles={linear:LinearEnergyWifi};
function Wifi({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Wifi};
