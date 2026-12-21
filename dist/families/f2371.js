import {createElement} from "react";
import {LinearDevicesMonitorAlt} from "../icons/LinearDevicesMonitorAlt.js";
const styles={linear:LinearDevicesMonitorAlt};
function MonitorAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MonitorAlt};
