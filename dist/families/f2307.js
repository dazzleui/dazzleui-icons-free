import {createElement} from "react";
import {LinearDevicesGamingPadAlt1} from "../icons/LinearDevicesGamingPadAlt1.js";
const styles={linear:LinearDevicesGamingPadAlt1};
function GamingPadAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {GamingPadAlt1};
