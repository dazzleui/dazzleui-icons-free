import {createElement} from "react";
import {LinearDevicesMouseAlt3} from "../icons/LinearDevicesMouseAlt3.js";
const styles={linear:LinearDevicesMouseAlt3};
function MouseAlt3({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MouseAlt3};
