import {createElement} from "react";
import {LinearEnergyPowerOff} from "../icons/LinearEnergyPowerOff.js";
const styles={linear:LinearEnergyPowerOff};
function PowerOff({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PowerOff};
