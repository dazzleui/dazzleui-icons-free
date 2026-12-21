import {createElement} from "react";
import {LinearTextFormattingCircleCheck} from "../icons/LinearTextFormattingCircleCheck.js";
const styles={linear:LinearTextFormattingCircleCheck};
function CircleCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CircleCheck};
