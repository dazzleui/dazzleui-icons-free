import {createElement} from "react";
import {LinearDevicesModemAlt2} from "../icons/LinearDevicesModemAlt2.js";
const styles={linear:LinearDevicesModemAlt2};
function ModemAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ModemAlt2};
