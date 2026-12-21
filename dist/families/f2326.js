import {createElement} from "react";
import {LinearDevicesLaptopCheck} from "../icons/LinearDevicesLaptopCheck.js";
const styles={linear:LinearDevicesLaptopCheck};
function LaptopCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LaptopCheck};
