import {createElement} from "react";
import {LinearEnergyBatteryFull} from "../icons/LinearEnergyBatteryFull.js";
const styles={linear:LinearEnergyBatteryFull};
function BatteryFull({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BatteryFull};
