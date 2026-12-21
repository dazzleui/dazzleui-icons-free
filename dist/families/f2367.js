import {createElement} from "react";
import {LinearDevicesMonitorAlt3} from "../icons/LinearDevicesMonitorAlt3.js";
const styles={linear:LinearDevicesMonitorAlt3};
function MonitorAlt3({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MonitorAlt3};
