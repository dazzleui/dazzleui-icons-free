import {createElement} from "react";
import {LinearEditingCircleHalfStroke} from "../icons/LinearEditingCircleHalfStroke.js";
const styles={linear:LinearEditingCircleHalfStroke};
function CircleHalfStroke({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CircleHalfStroke};
