import {createElement} from "react";
import {LinearArrowsArrowRightToArc} from "../icons/LinearArrowsArrowRightToArc.js";
const styles={linear:LinearArrowsArrowRightToArc};
function ArrowRightToArc({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowRightToArc};
