import {createElement} from "react";
import {LinearDevicesLaptopAlt} from "../icons/LinearDevicesLaptopAlt.js";
const styles={linear:LinearDevicesLaptopAlt};
function LaptopAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LaptopAlt};
