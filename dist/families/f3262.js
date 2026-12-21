import {createElement} from "react";
import {LinearTextFormattingDocumentLayoutCenter} from "../icons/LinearTextFormattingDocumentLayoutCenter.js";
const styles={linear:LinearTextFormattingDocumentLayoutCenter};
function DocumentLayoutCenter({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DocumentLayoutCenter};
