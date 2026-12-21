import {createElement} from "react";
import {LinearDevicesModemAlt3} from "../icons/LinearDevicesModemAlt3.js";
const styles={linear:LinearDevicesModemAlt3};
function ModemAlt3({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ModemAlt3};
