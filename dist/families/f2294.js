import {createElement} from "react";
import {LinearDevicesCameraAlt1} from "../icons/LinearDevicesCameraAlt1.js";
const styles={linear:LinearDevicesCameraAlt1};
function CameraAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CameraAlt1};
