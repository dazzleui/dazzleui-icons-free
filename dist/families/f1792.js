import {createElement} from "react";
import {LinearArrowsArrowRotateRight24} from "../icons/LinearArrowsArrowRotateRight24.js";
const styles={linear:LinearArrowsArrowRotateRight24};
function ArrowRotateRight24({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowRotateRight24};
