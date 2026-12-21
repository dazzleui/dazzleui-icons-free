import {createElement} from "react";
import {LinearArrowsCornerDownRight} from "../icons/LinearArrowsCornerDownRight.js";
const styles={linear:LinearArrowsCornerDownRight};
function CornerDownRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CornerDownRight};
