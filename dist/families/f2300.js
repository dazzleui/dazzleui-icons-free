import {createElement} from "react";
import {LinearDevicesCircuit} from "../icons/LinearDevicesCircuit.js";
const styles={linear:LinearDevicesCircuit};
function Circuit({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Circuit};
