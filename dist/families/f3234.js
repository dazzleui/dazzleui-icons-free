import {createElement} from "react";
import {LinearTextFormattingAlignAlt} from "../icons/LinearTextFormattingAlignAlt.js";
const styles={linear:LinearTextFormattingAlignAlt};
function AlignAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {AlignAlt};
