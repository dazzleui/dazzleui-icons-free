import {createElement} from "react";
import {LinearTextFormattingSortAmountUp} from "../icons/LinearTextFormattingSortAmountUp.js";
const styles={linear:LinearTextFormattingSortAmountUp};
function SortAmountUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SortAmountUp};
