import {createElement} from "react";
import {LinearTextFormattingTextWidth} from "../icons/LinearTextFormattingTextWidth.js";
const styles={linear:LinearTextFormattingTextWidth};
function TextWidth({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TextWidth};
