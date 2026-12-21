import {createElement} from "react";
import {LinearDevicesWebcamSlash} from "../icons/LinearDevicesWebcamSlash.js";
const styles={linear:LinearDevicesWebcamSlash};
function WebcamSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {WebcamSlash};
