import {createElement} from "react";
import {LinearTextFormattingDocumentLayoutLeft} from "../icons/LinearTextFormattingDocumentLayoutLeft.js";
const styles={linear:LinearTextFormattingDocumentLayoutLeft};
function DocumentLayoutLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DocumentLayoutLeft};
