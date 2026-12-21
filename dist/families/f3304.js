import {createElement} from "react";
import {LinearTextFormattingParagraph} from "../icons/LinearTextFormattingParagraph.js";
const styles={linear:LinearTextFormattingParagraph};
function Paragraph({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Paragraph};
