import {createElement} from "react";
import {LinearTextFormattingTableRows} from "../icons/LinearTextFormattingTableRows.js";
const styles={linear:LinearTextFormattingTableRows};
function TableRows({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TableRows};
