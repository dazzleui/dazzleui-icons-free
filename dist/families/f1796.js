import {createElement} from "react";
import {LinearArrowsArrowSmUp} from "../icons/LinearArrowsArrowSmUp.js";
const styles={linear:LinearArrowsArrowSmUp};
function ArrowSmUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowSmUp};
