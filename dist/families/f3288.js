import {createElement} from "react";
import {LinearTextFormattingLineHeight} from "../icons/LinearTextFormattingLineHeight.js";
const styles={linear:LinearTextFormattingLineHeight};
function LineHeight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LineHeight};
