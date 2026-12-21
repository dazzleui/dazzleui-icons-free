import {createElement} from "react";
import {LinearArrowsArrowSmLeft} from "../icons/LinearArrowsArrowSmLeft.js";
const styles={linear:LinearArrowsArrowSmLeft};
function ArrowSmLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowSmLeft};
