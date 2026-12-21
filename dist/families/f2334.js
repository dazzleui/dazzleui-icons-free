import {createElement} from "react";
import {LinearDevicesLaptopSearchAlt} from "../icons/LinearDevicesLaptopSearchAlt.js";
const styles={linear:LinearDevicesLaptopSearchAlt};
function LaptopSearchAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LaptopSearchAlt};
