import {createElement} from "react";
import {LinearTextFormattingAlignCenterAlt} from "../icons/LinearTextFormattingAlignCenterAlt.js";
const styles={linear:LinearTextFormattingAlignCenterAlt};
function AlignCenterAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {AlignCenterAlt};
