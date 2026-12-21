import {createElement} from "react";
import {LinearTextFormattingH2} from "../icons/LinearTextFormattingH2.js";
const styles={linear:LinearTextFormattingH2};
function H2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {H2};
