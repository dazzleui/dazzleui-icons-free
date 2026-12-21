import {createElement} from "react";
import {LinearArrowsArrowUpRight} from "../icons/LinearArrowsArrowUpRight.js";
const styles={linear:LinearArrowsArrowUpRight};
function ArrowUpRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowUpRight};
