import {createElement} from "react";
import {LinearDevicesWebcamSlashAlt} from "../icons/LinearDevicesWebcamSlashAlt.js";
const styles={linear:LinearDevicesWebcamSlashAlt};
function WebcamSlashAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {WebcamSlashAlt};
