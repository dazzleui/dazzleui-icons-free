import {createElement} from "react";
import {LinearArrowsArrowCircleUpRight} from "../icons/LinearArrowsArrowCircleUpRight.js";
const styles={linear:LinearArrowsArrowCircleUpRight};
function ArrowCircleUpRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowCircleUpRight};
