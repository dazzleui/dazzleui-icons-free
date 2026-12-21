import {createElement} from "react";
import {LinearTextFormattingSubscript} from "../icons/LinearTextFormattingSubscript.js";
const styles={linear:LinearTextFormattingSubscript};
function Subscript({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Subscript};
