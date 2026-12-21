import {createElement} from "react";
import {LinearDevicesLaptopExclamationAlt} from "../icons/LinearDevicesLaptopExclamationAlt.js";
const styles={linear:LinearDevicesLaptopExclamationAlt};
function LaptopExclamationAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LaptopExclamationAlt};
