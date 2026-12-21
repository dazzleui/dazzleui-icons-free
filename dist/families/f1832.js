import {createElement} from "react";
import {LinearArrowsChevronDown} from "../icons/LinearArrowsChevronDown.js";
const styles={linear:LinearArrowsChevronDown};
function ChevronDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ChevronDown};
