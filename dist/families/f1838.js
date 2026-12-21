import {createElement} from "react";
import {LinearArrowsChevronRight} from "../icons/LinearArrowsChevronRight.js";
const styles={linear:LinearArrowsChevronRight};
function ChevronRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ChevronRight};
