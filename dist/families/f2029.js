import {createElement} from "react";
import {LinearBusinessPaperclip} from "../icons/LinearBusinessPaperclip.js";
const styles={linear:LinearBusinessPaperclip};
function Paperclip({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Paperclip};
