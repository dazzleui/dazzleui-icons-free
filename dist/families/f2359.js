import {createElement} from "react";
import {LinearDevicesMobile} from "../icons/LinearDevicesMobile.js";
const styles={linear:LinearDevicesMobile};
function Mobile({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Mobile};
