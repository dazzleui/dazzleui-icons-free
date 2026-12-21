import {createElement} from "react";
import {LinearMapsLocationPinSlash} from "../icons/LinearMapsLocationPinSlash.js";
const styles={linear:LinearMapsLocationPinSlash};
function LocationPinSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LocationPinSlash};
