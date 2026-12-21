import {createElement} from "react";
import {LinearTextFormattingColumns2} from "../icons/LinearTextFormattingColumns2.js";
const styles={linear:LinearTextFormattingColumns2};
function Columns2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Columns2};
