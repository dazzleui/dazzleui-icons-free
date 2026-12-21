import {createElement} from "react";
import {LinearArrowsArrowsLeftRight} from "../icons/LinearArrowsArrowsLeftRight.js";
const styles={linear:LinearArrowsArrowsLeftRight};
function ArrowsLeftRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowsLeftRight};
