import {createElement} from "react";
import {LinearDevicesMicrophoneAlt} from "../icons/LinearDevicesMicrophoneAlt.js";
const styles={linear:LinearDevicesMicrophoneAlt};
function MicrophoneAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MicrophoneAlt};
