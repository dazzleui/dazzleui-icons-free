import {createElement} from "react";
import {LinearDevicesMicrophoneSlashAlt1} from "../icons/LinearDevicesMicrophoneSlashAlt1.js";
const styles={linear:LinearDevicesMicrophoneSlashAlt1};
function MicrophoneSlashAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MicrophoneSlashAlt1};
