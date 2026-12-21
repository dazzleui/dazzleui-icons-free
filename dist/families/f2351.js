import {createElement} from "react";
import {LinearDevicesMobileAlt1} from "../icons/LinearDevicesMobileAlt1.js";
const styles={linear:LinearDevicesMobileAlt1};
function MobileAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MobileAlt1};
