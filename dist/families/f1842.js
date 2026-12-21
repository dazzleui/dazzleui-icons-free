import {createElement} from "react";
import {LinearArrowsChevronSelectorVertical} from "../icons/LinearArrowsChevronSelectorVertical.js";
const styles={linear:LinearArrowsChevronSelectorVertical};
function ChevronSelectorVertical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ChevronSelectorVertical};
