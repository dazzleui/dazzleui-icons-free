import {createElement} from "react";
import {LinearTextFormattingTextSize} from "../icons/LinearTextFormattingTextSize.js";
const styles={linear:LinearTextFormattingTextSize};
function TextSize({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TextSize};
