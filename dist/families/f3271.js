import {createElement} from "react";
import {LinearTextFormattingFont} from "../icons/LinearTextFormattingFont.js";
const styles={linear:LinearTextFormattingFont};
function Font({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Font};
