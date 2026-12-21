import {createElement} from "react";
import {LinearDevicesWebcamAlt1} from "../icons/LinearDevicesWebcamAlt1.js";
const styles={linear:LinearDevicesWebcamAlt1};
function WebcamAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {WebcamAlt1};
