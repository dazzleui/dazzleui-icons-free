import {createElement} from "react";
import {LinearArrowsArrowNarrowUp} from "../icons/LinearArrowsArrowNarrowUp.js";
const styles={linear:LinearArrowsArrowNarrowUp};
function ArrowNarrowUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowNarrowUp};
