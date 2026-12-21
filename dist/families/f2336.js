import {createElement} from "react";
import {LinearDevicesLaptopShieldAlt} from "../icons/LinearDevicesLaptopShieldAlt.js";
const styles={linear:LinearDevicesLaptopShieldAlt};
function LaptopShieldAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LaptopShieldAlt};
