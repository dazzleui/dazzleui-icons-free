import {createElement} from "react";
import {LinearDevicesPrinterAlt} from "../icons/LinearDevicesPrinterAlt.js";
const styles={linear:LinearDevicesPrinterAlt};
function PrinterAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PrinterAlt};
