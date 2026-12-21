import {createElement} from "react";
import {LinearDevicesLaptopArrowUpAlt} from "../icons/LinearDevicesLaptopArrowUpAlt.js";
const styles={linear:LinearDevicesLaptopArrowUpAlt};
function LaptopArrowUpAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LaptopArrowUpAlt};
