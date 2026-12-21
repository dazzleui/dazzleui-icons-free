import {createElement} from "react";
import {LinearTextFormattingFilter} from "../icons/LinearTextFormattingFilter.js";
const styles={linear:LinearTextFormattingFilter};
function Filter({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Filter};
