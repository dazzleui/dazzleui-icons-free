import {createElement} from "react";
import {LinearTextFormattingTableAlt} from "../icons/LinearTextFormattingTableAlt.js";
const styles={linear:LinearTextFormattingTableAlt};
function TableAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TableAlt};
