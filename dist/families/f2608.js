import {createElement} from "react";
import {LinearEnergyMonitorWater} from "../icons/LinearEnergyMonitorWater.js";
const styles={linear:LinearEnergyMonitorWater};
function MonitorWater({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MonitorWater};
