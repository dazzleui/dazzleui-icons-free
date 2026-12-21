import {createElement} from "react";
import {LinearTextFormattingCheck} from "../icons/LinearTextFormattingCheck.js";
const styles={linear:LinearTextFormattingCheck};
function Check({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Check};
