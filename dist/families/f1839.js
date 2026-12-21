import {createElement} from "react";
import {LinearArrowsChevronSelectorHorizontalDot} from "../icons/LinearArrowsChevronSelectorHorizontalDot.js";
const styles={linear:LinearArrowsChevronSelectorHorizontalDot};
function ChevronSelectorHorizontalDot({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ChevronSelectorHorizontalDot};
