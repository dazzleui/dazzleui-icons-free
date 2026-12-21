import {createElement} from "react";
import {LinearTextFormattingAlignLetterRight} from "../icons/LinearTextFormattingAlignLetterRight.js";
const styles={linear:LinearTextFormattingAlignLetterRight};
function AlignLetterRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {AlignLetterRight};
