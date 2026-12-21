import {createElement} from "react";
import {LinearArrowsArrowCircleDownRight} from "../icons/LinearArrowsArrowCircleDownRight.js";
const styles={linear:LinearArrowsArrowCircleDownRight};
function ArrowCircleDownRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowCircleDownRight};
