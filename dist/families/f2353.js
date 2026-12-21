import {createElement} from "react";
import {LinearDevicesMobileAlt} from "../icons/LinearDevicesMobileAlt.js";
const styles={linear:LinearDevicesMobileAlt};
function MobileAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MobileAlt};
