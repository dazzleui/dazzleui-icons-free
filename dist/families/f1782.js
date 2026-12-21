import {createElement} from "react";
import {LinearArrowsArrowNarrowRightMove} from "../icons/LinearArrowsArrowNarrowRightMove.js";
const styles={linear:LinearArrowsArrowNarrowRightMove};
function ArrowNarrowRightMove({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowNarrowRightMove};
