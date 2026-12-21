import {createElement} from "react";
import {LinearDevicesDiscAlt} from "../icons/LinearDevicesDiscAlt.js";
const styles={linear:LinearDevicesDiscAlt};
function DiscAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DiscAlt};
