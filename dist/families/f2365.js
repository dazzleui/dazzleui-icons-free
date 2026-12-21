import {createElement} from "react";
import {LinearDevicesMonitorAlt1} from "../icons/LinearDevicesMonitorAlt1.js";
const styles={linear:LinearDevicesMonitorAlt1};
function MonitorAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MonitorAlt1};
