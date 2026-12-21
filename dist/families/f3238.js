import {createElement} from "react";
import {LinearTextFormattingAlignJustify} from "../icons/LinearTextFormattingAlignJustify.js";
const styles={linear:LinearTextFormattingAlignJustify};
function AlignJustify({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {AlignJustify};
