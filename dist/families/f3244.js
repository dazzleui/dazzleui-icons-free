import {createElement} from "react";
import {LinearTextFormattingBold} from "../icons/LinearTextFormattingBold.js";
const styles={linear:LinearTextFormattingBold};
function Bold({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Bold};
