import {createElement} from "react";
import {LinearDevicesMouseAlt4} from "../icons/LinearDevicesMouseAlt4.js";
const styles={linear:LinearDevicesMouseAlt4};
function MouseAlt4({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MouseAlt4};
