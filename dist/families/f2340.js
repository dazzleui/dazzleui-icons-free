import {createElement} from "react";
import {LinearDevicesLaptopWired} from "../icons/LinearDevicesLaptopWired.js";
const styles={linear:LinearDevicesLaptopWired};
function LaptopWired({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LaptopWired};
