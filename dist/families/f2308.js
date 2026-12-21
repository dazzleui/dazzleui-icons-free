import {createElement} from "react";
import {LinearDevicesGamingPadAlt} from "../icons/LinearDevicesGamingPadAlt.js";
const styles={linear:LinearDevicesGamingPadAlt};
function GamingPadAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {GamingPadAlt};
