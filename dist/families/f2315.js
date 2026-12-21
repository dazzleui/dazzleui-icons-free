import {createElement} from "react";
import {LinearDevicesKeyboardAlt1} from "../icons/LinearDevicesKeyboardAlt1.js";
const styles={linear:LinearDevicesKeyboardAlt1};
function KeyboardAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {KeyboardAlt1};
