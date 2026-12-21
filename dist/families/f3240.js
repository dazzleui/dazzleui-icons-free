import {createElement} from "react";
import {LinearTextFormattingAlignLeft} from "../icons/LinearTextFormattingAlignLeft.js";
const styles={linear:LinearTextFormattingAlignLeft};
function AlignLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {AlignLeft};
