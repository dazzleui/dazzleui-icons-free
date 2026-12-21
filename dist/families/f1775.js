import {createElement} from "react";
import {LinearArrowsArrowNarrowCircleBrokenUpRight} from "../icons/LinearArrowsArrowNarrowCircleBrokenUpRight.js";
const styles={linear:LinearArrowsArrowNarrowCircleBrokenUpRight};
function ArrowNarrowCircleBrokenUpRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowNarrowCircleBrokenUpRight};
