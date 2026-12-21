import {createElement} from "react";
import {LinearDevicesTvAlt1} from "../icons/LinearDevicesTvAlt1.js";
const styles={linear:LinearDevicesTvAlt1};
function TvAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TvAlt1};
