import {createElement} from "react";
import {LinearArrowsArrowDownArrowUp} from "../icons/LinearArrowsArrowDownArrowUp.js";
const styles={linear:LinearArrowsArrowDownArrowUp};
function ArrowDownArrowUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowDownArrowUp};
