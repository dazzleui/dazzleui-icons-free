import {createElement} from "react";
import {LinearArrowsArrowUpFromArc} from "../icons/LinearArrowsArrowUpFromArc.js";
const styles={linear:LinearArrowsArrowUpFromArc};
function ArrowUpFromArc({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowUpFromArc};
