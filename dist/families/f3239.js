import {createElement} from "react";
import {LinearTextFormattingAlignLeftJustify} from "../icons/LinearTextFormattingAlignLeftJustify.js";
const styles={linear:LinearTextFormattingAlignLeftJustify};
function AlignLeftJustify({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {AlignLeftJustify};
