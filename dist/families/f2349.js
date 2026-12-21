import {createElement} from "react";
import {LinearDevicesMicrophoneSlash} from "../icons/LinearDevicesMicrophoneSlash.js";
const styles={linear:LinearDevicesMicrophoneSlash};
function MicrophoneSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MicrophoneSlash};
