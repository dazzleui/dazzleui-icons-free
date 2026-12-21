import {createElement} from "react";
import {LinearDevicesMobileAlt2} from "../icons/LinearDevicesMobileAlt2.js";
const styles={linear:LinearDevicesMobileAlt2};
function MobileAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MobileAlt2};
