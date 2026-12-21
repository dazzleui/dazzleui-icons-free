import {createElement} from "react";
import {LinearDevicesLaptopXmarkAlt} from "../icons/LinearDevicesLaptopXmarkAlt.js";
const styles={linear:LinearDevicesLaptopXmarkAlt};
function LaptopXmarkAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LaptopXmarkAlt};
