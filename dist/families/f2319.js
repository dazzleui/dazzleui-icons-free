import {createElement} from "react";
import {LinearDevicesLaptopAlt2} from "../icons/LinearDevicesLaptopAlt2.js";
const styles={linear:LinearDevicesLaptopAlt2};
function LaptopAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LaptopAlt2};
