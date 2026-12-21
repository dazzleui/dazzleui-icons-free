import {createElement} from "react";
import {LinearArrowsChevronUpLeft} from "../icons/LinearArrowsChevronUpLeft.js";
const styles={linear:LinearArrowsChevronUpLeft};
function ChevronUpLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ChevronUpLeft};
