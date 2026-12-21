import {createElement} from "react";
import {LinearTextFormattingBorderLeft} from "../icons/LinearTextFormattingBorderLeft.js";
const styles={linear:LinearTextFormattingBorderLeft};
function BorderLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BorderLeft};
