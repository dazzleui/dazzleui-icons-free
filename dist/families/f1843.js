import {createElement} from "react";
import {LinearArrowsChevronUpDot} from "../icons/LinearArrowsChevronUpDot.js";
const styles={linear:LinearArrowsChevronUpDot};
function ChevronUpDot({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ChevronUpDot};
