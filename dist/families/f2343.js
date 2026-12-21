import {createElement} from "react";
import {LinearDevicesLaptop} from "../icons/LinearDevicesLaptop.js";
const styles={linear:LinearDevicesLaptop};
function Laptop({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Laptop};
