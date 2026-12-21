import {createElement} from "react";
import {LinearTextFormattingMenuAlt1} from "../icons/LinearTextFormattingMenuAlt1.js";
const styles={linear:LinearTextFormattingMenuAlt1};
function MenuAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MenuAlt1};
