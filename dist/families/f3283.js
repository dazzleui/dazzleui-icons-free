import {createElement} from "react";
import {LinearTextFormattingLeftToRightTextDirection} from "../icons/LinearTextFormattingLeftToRightTextDirection.js";
const styles={linear:LinearTextFormattingLeftToRightTextDirection};
function LeftToRightTextDirection({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LeftToRightTextDirection};
