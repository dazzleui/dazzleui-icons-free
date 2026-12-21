import {createElement} from "react";
import {LinearArrowsArrowNarrowCircleBrokenUpLeft} from "../icons/LinearArrowsArrowNarrowCircleBrokenUpLeft.js";
const styles={linear:LinearArrowsArrowNarrowCircleBrokenUpLeft};
function ArrowNarrowCircleBrokenUpLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowNarrowCircleBrokenUpLeft};
