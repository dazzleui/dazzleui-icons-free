import {createElement} from "react";
import {LinearDevicesMonitorAlt2} from "../icons/LinearDevicesMonitorAlt2.js";
const styles={linear:LinearDevicesMonitorAlt2};
function MonitorAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MonitorAlt2};
