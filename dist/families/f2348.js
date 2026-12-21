import {createElement} from "react";
import {LinearDevicesMicrophoneSlashAlt} from "../icons/LinearDevicesMicrophoneSlashAlt.js";
const styles={linear:LinearDevicesMicrophoneSlashAlt};
function MicrophoneSlashAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MicrophoneSlashAlt};
