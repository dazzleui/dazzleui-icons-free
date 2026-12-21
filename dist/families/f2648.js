import {createElement} from "react";
import {LinearFilesClipboard} from "../icons/LinearFilesClipboard.js";
const styles={linear:LinearFilesClipboard};
function Clipboard({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Clipboard};
