import {createElement} from "react";
import {LinearDevicesMobileCheck} from "../icons/LinearDevicesMobileCheck.js";
const styles={linear:LinearDevicesMobileCheck};
function MobileCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MobileCheck};
