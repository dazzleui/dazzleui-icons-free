import {createElement} from "react";
import {LinearEnergyBatteryExclamation} from "../icons/LinearEnergyBatteryExclamation.js";
const styles={linear:LinearEnergyBatteryExclamation};
function BatteryExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BatteryExclamation};
