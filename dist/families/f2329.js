import {createElement} from "react";
import {LinearDevicesLaptopExclamation} from "../icons/LinearDevicesLaptopExclamation.js";
const styles={linear:LinearDevicesLaptopExclamation};
function LaptopExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LaptopExclamation};
