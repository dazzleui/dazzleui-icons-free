import {createElement} from "react";
import {LinearDevicesMonitorAlt6} from "../icons/LinearDevicesMonitorAlt6.js";
const styles={linear:LinearDevicesMonitorAlt6};
function MonitorAlt6({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MonitorAlt6};
