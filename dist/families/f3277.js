import {createElement} from "react";
import {LinearTextFormattingHorizontalRule} from "../icons/LinearTextFormattingHorizontalRule.js";
const styles={linear:LinearTextFormattingHorizontalRule};
function HorizontalRule({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HorizontalRule};
