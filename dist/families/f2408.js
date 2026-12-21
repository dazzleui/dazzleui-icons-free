import {createElement} from "react";
import {LinearDevicesWeight} from "../icons/LinearDevicesWeight.js";
const styles={linear:LinearDevicesWeight};
function Weight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Weight};
