import {createElement} from "react";
import {LinearDevicesMicrophoneAlt1} from "../icons/LinearDevicesMicrophoneAlt1.js";
const styles={linear:LinearDevicesMicrophoneAlt1};
function MicrophoneAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MicrophoneAlt1};
