import {createElement} from "react";
import {LinearDevicesMouse} from "../icons/LinearDevicesMouse.js";
const styles={linear:LinearDevicesMouse};
function Mouse({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Mouse};
