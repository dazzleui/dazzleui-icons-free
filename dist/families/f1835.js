import {createElement} from "react";
import {LinearArrowsChevronLeft} from "../icons/LinearArrowsChevronLeft.js";
const styles={linear:LinearArrowsChevronLeft};
function ChevronLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ChevronLeft};
