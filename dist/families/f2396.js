import {createElement} from "react";
import {LinearDevicesUsbFlashDriveAlt1} from "../icons/LinearDevicesUsbFlashDriveAlt1.js";
const styles={linear:LinearDevicesUsbFlashDriveAlt1};
function UsbFlashDriveAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {UsbFlashDriveAlt1};
