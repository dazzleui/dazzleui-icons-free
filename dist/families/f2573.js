import {createElement} from "react";
import {LinearEnergyBatteryMid} from "../icons/LinearEnergyBatteryMid.js";
const styles={linear:LinearEnergyBatteryMid};
function BatteryMid({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BatteryMid};
