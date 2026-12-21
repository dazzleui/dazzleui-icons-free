import {createElement} from "react";
import {LinearArrowsArrowNarrowCircleBrokenDown} from "../icons/LinearArrowsArrowNarrowCircleBrokenDown.js";
const styles={linear:LinearArrowsArrowNarrowCircleBrokenDown};
function ArrowNarrowCircleBrokenDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowNarrowCircleBrokenDown};
