import {createElement} from "react";
import {LinearDevicesKeyboardAlt} from "../icons/LinearDevicesKeyboardAlt.js";
const styles={linear:LinearDevicesKeyboardAlt};
function KeyboardAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {KeyboardAlt};
