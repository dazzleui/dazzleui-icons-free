import {createElement} from "react";
import {LinearArrowsArrowNarrowCircleBrokenDownLeft} from "../icons/LinearArrowsArrowNarrowCircleBrokenDownLeft.js";
const styles={linear:LinearArrowsArrowNarrowCircleBrokenDownLeft};
function ArrowNarrowCircleBrokenDownLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowNarrowCircleBrokenDownLeft};
