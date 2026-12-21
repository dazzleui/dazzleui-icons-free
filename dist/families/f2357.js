import {createElement} from "react";
import {LinearDevicesMobileSlash} from "../icons/LinearDevicesMobileSlash.js";
const styles={linear:LinearDevicesMobileSlash};
function MobileSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MobileSlash};
