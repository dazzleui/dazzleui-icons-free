import {createElement} from "react";
import {LinearDevicesMonitor} from "../icons/LinearDevicesMonitor.js";
const styles={linear:LinearDevicesMonitor};
function Monitor({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Monitor};
