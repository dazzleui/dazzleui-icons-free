import {createElement} from "react";
import {LinearArrowsSortUp} from "../icons/LinearArrowsSortUp.js";
const styles={linear:LinearArrowsSortUp};
function SortUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SortUp};
