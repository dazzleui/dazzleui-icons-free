import {createElement} from "react";
import {LinearTextFormattingMenuAlt2} from "../icons/LinearTextFormattingMenuAlt2.js";
const styles={linear:LinearTextFormattingMenuAlt2};
function MenuAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MenuAlt2};
