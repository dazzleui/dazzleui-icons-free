import {createElement} from "react";
import {LinearMapsLocationPinAlt} from "../icons/LinearMapsLocationPinAlt.js";
const styles={linear:LinearMapsLocationPinAlt};
function LocationPinAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LocationPinAlt};
