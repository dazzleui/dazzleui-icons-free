import {createElement} from "react";
import {LinearArrowsArrowCircleDownLeft} from "../icons/LinearArrowsArrowCircleDownLeft.js";
const styles={linear:LinearArrowsArrowCircleDownLeft};
function ArrowCircleDownLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowCircleDownLeft};
