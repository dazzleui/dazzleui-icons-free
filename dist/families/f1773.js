import {createElement} from "react";
import {LinearArrowsArrowNarrowCircleBrokenRight} from "../icons/LinearArrowsArrowNarrowCircleBrokenRight.js";
const styles={linear:LinearArrowsArrowNarrowCircleBrokenRight};
function ArrowNarrowCircleBrokenRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowNarrowCircleBrokenRight};
