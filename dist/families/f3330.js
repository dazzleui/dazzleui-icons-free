import {createElement} from "react";
import {LinearTextFormattingText} from "../icons/LinearTextFormattingText.js";
const styles={linear:LinearTextFormattingText};
function Text({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Text};
