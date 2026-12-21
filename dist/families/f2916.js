import {createElement} from "react";
import {LinearMapsLocationExclamation} from "../icons/LinearMapsLocationExclamation.js";
const styles={linear:LinearMapsLocationExclamation};
function LocationExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LocationExclamation};
