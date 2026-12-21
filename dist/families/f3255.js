import {createElement} from "react";
import {LinearTextFormattingCheckDouble} from "../icons/LinearTextFormattingCheckDouble.js";
const styles={linear:LinearTextFormattingCheckDouble};
function CheckDouble({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CheckDouble};
