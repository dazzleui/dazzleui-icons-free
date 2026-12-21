import {createElement} from "react";
import {LinearDevicesLaptopRefreshAlt} from "../icons/LinearDevicesLaptopRefreshAlt.js";
const styles={linear:LinearDevicesLaptopRefreshAlt};
function LaptopRefreshAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LaptopRefreshAlt};
