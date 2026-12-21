import {createElement} from "react";
import {LinearDevicesWebcam} from "../icons/LinearDevicesWebcam.js";
const styles={linear:LinearDevicesWebcam};
function Webcam({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Webcam};
