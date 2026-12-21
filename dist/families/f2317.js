import {createElement} from "react";
import {LinearDevicesKeyboard} from "../icons/LinearDevicesKeyboard.js";
const styles={linear:LinearDevicesKeyboard};
function Keyboard({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Keyboard};
