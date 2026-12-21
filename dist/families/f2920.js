import {createElement} from "react";
import {LinearMapsLocationPinLock} from "../icons/LinearMapsLocationPinLock.js";
const styles={linear:LinearMapsLocationPinLock};
function LocationPinLock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LocationPinLock};
