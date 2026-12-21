import {createElement} from "react";
import {LinearArrowsChevronSelectorHorizontal} from "../icons/LinearArrowsChevronSelectorHorizontal.js";
const styles={linear:LinearArrowsChevronSelectorHorizontal};
function ChevronSelectorHorizontal({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ChevronSelectorHorizontal};
