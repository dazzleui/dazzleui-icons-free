import {createElement} from "react";
import {LinearArrowsCornerRightUp} from "../icons/LinearArrowsCornerRightUp.js";
const styles={linear:LinearArrowsCornerRightUp};
function CornerRightUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CornerRightUp};
