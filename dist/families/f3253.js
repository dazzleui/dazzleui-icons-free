import {createElement} from "react";
import {LinearTextFormattingBorderTop} from "../icons/LinearTextFormattingBorderTop.js";
const styles={linear:LinearTextFormattingBorderTop};
function BorderTop({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BorderTop};
