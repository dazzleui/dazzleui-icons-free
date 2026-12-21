import {createElement} from "react";
import {LinearTextFormattingH1} from "../icons/LinearTextFormattingH1.js";
const styles={linear:LinearTextFormattingH1};
function H1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {H1};
