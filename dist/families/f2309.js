import {createElement} from "react";
import {LinearDevicesGamingPad} from "../icons/LinearDevicesGamingPad.js";
const styles={linear:LinearDevicesGamingPad};
function GamingPad({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {GamingPad};
