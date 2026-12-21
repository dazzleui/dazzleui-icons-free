import {createElement} from "react";
import {LinearDevicesModem} from "../icons/LinearDevicesModem.js";
const styles={linear:LinearDevicesModem};
function Modem({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Modem};
