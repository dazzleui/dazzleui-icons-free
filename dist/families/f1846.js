import {createElement} from "react";
import {LinearArrowsChevronUpRight} from "../icons/LinearArrowsChevronUpRight.js";
const styles={linear:LinearArrowsChevronUpRight};
function ChevronUpRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ChevronUpRight};
