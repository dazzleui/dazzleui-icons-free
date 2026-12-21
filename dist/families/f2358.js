import {createElement} from "react";
import {LinearDevicesMobileXmark} from "../icons/LinearDevicesMobileXmark.js";
const styles={linear:LinearDevicesMobileXmark};
function MobileXmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MobileXmark};
