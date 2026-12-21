import {createElement} from "react";
import {LinearTextFormattingColumns3} from "../icons/LinearTextFormattingColumns3.js";
const styles={linear:LinearTextFormattingColumns3};
function Columns3({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Columns3};
