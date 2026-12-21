import {createElement} from "react";
import {LinearFilesClipboardText} from "../icons/LinearFilesClipboardText.js";
const styles={linear:LinearFilesClipboardText};
function ClipboardText({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ClipboardText};
