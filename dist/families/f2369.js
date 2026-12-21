import {createElement} from "react";
import {LinearDevicesMonitorAlt5} from "../icons/LinearDevicesMonitorAlt5.js";
const styles={linear:LinearDevicesMonitorAlt5};
function MonitorAlt5({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MonitorAlt5};
