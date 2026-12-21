import {createElement} from "react";
import {LinearArrowsChevronSelectorVerticalDot} from "../icons/LinearArrowsChevronSelectorVerticalDot.js";
const styles={linear:LinearArrowsChevronSelectorVerticalDot};
function ChevronSelectorVerticalDot({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ChevronSelectorVerticalDot};
