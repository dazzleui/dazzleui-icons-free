import {createElement} from "react";
import {LinearDevicesLaptopSearch} from "../icons/LinearDevicesLaptopSearch.js";
const styles={linear:LinearDevicesLaptopSearch};
function LaptopSearch({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LaptopSearch};
