import {createElement} from "react";
import {LinearTextFormattingIndent} from "../icons/LinearTextFormattingIndent.js";
const styles={linear:LinearTextFormattingIndent};
function Indent({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Indent};
