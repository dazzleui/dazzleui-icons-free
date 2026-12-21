import {createElement} from "react";
import {LinearArrowsArrowNarrowCircleBrokenLeft} from "../icons/LinearArrowsArrowNarrowCircleBrokenLeft.js";
const styles={linear:LinearArrowsArrowNarrowCircleBrokenLeft};
function ArrowNarrowCircleBrokenLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowNarrowCircleBrokenLeft};
