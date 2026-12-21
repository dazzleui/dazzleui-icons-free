import {createElement} from "react";
import {LinearDevicesMouseAlt} from "../icons/LinearDevicesMouseAlt.js";
const styles={linear:LinearDevicesMouseAlt};
function MouseAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MouseAlt};
