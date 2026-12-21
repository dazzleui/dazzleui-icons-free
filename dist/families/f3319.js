import {createElement} from "react";
import {LinearTextFormattingTableCellsLarge} from "../icons/LinearTextFormattingTableCellsLarge.js";
const styles={linear:LinearTextFormattingTableCellsLarge};
function TableCellsLarge({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TableCellsLarge};
