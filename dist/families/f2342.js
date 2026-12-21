import {createElement} from "react";
import {LinearDevicesLaptopXmark} from "../icons/LinearDevicesLaptopXmark.js";
const styles={linear:LinearDevicesLaptopXmark};
function LaptopXmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LaptopXmark};
