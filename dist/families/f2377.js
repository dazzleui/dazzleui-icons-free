import {createElement} from "react";
import {LinearDevicesMouseAlt5} from "../icons/LinearDevicesMouseAlt5.js";
const styles={linear:LinearDevicesMouseAlt5};
function MouseAlt5({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MouseAlt5};
