import {createElement} from "react";
import {LinearArrowsCornerUpLeft} from "../icons/LinearArrowsCornerUpLeft.js";
const styles={linear:LinearArrowsCornerUpLeft};
function CornerUpLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CornerUpLeft};
