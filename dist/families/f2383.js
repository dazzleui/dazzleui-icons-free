import {createElement} from "react";
import {LinearDevicesPrinter} from "../icons/LinearDevicesPrinter.js";
const styles={linear:LinearDevicesPrinter};
function Printer({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Printer};
