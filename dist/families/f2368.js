import {createElement} from "react";
import {LinearDevicesMonitorAlt4} from "../icons/LinearDevicesMonitorAlt4.js";
const styles={linear:LinearDevicesMonitorAlt4};
function MonitorAlt4({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MonitorAlt4};
