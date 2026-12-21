import {createElement} from "react";
import {LinearDevicesMicrochip} from "../icons/LinearDevicesMicrochip.js";
const styles={linear:LinearDevicesMicrochip};
function Microchip({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Microchip};
