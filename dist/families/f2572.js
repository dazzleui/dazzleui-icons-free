import {createElement} from "react";
import {LinearEnergyBatteryLow} from "../icons/LinearEnergyBatteryLow.js";
const styles={linear:LinearEnergyBatteryLow};
function BatteryLow({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BatteryLow};
