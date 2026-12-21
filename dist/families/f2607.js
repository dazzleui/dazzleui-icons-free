import {createElement} from "react";
import {LinearEnergyMonitorSun} from "../icons/LinearEnergyMonitorSun.js";
const styles={linear:LinearEnergyMonitorSun};
function MonitorSun({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MonitorSun};
