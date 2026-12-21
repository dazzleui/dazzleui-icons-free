import {createElement} from "react";
import {LinearArrowsArrowCircleUpLeft} from "../icons/LinearArrowsArrowCircleUpLeft.js";
const styles={linear:LinearArrowsArrowCircleUpLeft};
function ArrowCircleUpLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowCircleUpLeft};
