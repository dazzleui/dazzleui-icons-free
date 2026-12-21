import {createElement} from "react";
import {LinearDevicesCameraAlt2} from "../icons/LinearDevicesCameraAlt2.js";
const styles={linear:LinearDevicesCameraAlt2};
function CameraAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CameraAlt2};
