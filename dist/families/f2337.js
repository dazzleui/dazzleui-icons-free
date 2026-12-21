import {createElement} from "react";
import {LinearDevicesLaptopShield} from "../icons/LinearDevicesLaptopShield.js";
const styles={linear:LinearDevicesLaptopShield};
function LaptopShield({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LaptopShield};
