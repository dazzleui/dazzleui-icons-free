import {createElement} from "react";
import {LinearDevicesMobileBolt} from "../icons/LinearDevicesMobileBolt.js";
const styles={linear:LinearDevicesMobileBolt};
function MobileBolt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MobileBolt};
