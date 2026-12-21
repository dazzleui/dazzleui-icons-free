import {createElement} from "react";
import {LinearTextFormattingTableCells} from "../icons/LinearTextFormattingTableCells.js";
const styles={linear:LinearTextFormattingTableCells};
function TableCells({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TableCells};
