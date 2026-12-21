import {createElement} from "react";
import {LinearDevicesMouseAlt2} from "../icons/LinearDevicesMouseAlt2.js";
const styles={linear:LinearDevicesMouseAlt2};
function MouseAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MouseAlt2};
