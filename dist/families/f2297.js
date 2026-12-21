import {createElement} from "react";
import {LinearDevicesCameraSlash} from "../icons/LinearDevicesCameraSlash.js";
const styles={linear:LinearDevicesCameraSlash};
function CameraSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CameraSlash};
