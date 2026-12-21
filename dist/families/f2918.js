import {createElement} from "react";
import {LinearMapsLocationPinAlt1} from "../icons/LinearMapsLocationPinAlt1.js";
const styles={linear:LinearMapsLocationPinAlt1};
function LocationPinAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LocationPinAlt1};
