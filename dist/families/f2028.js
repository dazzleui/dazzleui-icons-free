import {createElement} from "react";
import {LinearBusinessPaperclipSlash} from "../icons/LinearBusinessPaperclipSlash.js";
const styles={linear:LinearBusinessPaperclipSlash};
function PaperclipSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PaperclipSlash};
