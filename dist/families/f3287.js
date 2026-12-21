import {createElement} from "react";
import {LinearTextFormattingLineColumns} from "../icons/LinearTextFormattingLineColumns.js";
const styles={linear:LinearTextFormattingLineColumns};
function LineColumns({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LineColumns};
