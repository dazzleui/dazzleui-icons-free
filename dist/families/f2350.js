import {createElement} from "react";
import {LinearDevicesMicrophone} from "../icons/LinearDevicesMicrophone.js";
const styles={linear:LinearDevicesMicrophone};
function Microphone({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Microphone};
