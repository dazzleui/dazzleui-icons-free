import {createElement} from "react";
import {LinearDevicesWebcamAlt2} from "../icons/LinearDevicesWebcamAlt2.js";
const styles={linear:LinearDevicesWebcamAlt2};
function WebcamAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {WebcamAlt2};
