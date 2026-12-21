import {createElement} from "react";
import {LinearTextFormattingAlignCenterJustify} from "../icons/LinearTextFormattingAlignCenterJustify.js";
const styles={linear:LinearTextFormattingAlignCenterJustify};
function AlignCenterJustify({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {AlignCenterJustify};
