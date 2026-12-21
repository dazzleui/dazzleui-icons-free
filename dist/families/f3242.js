import {createElement} from "react";
import {LinearTextFormattingAlignRightJustify} from "../icons/LinearTextFormattingAlignRightJustify.js";
const styles={linear:LinearTextFormattingAlignRightJustify};
function AlignRightJustify({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {AlignRightJustify};
