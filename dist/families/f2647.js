import {createElement} from "react";
import {LinearFilesClipboardXmark} from "../icons/LinearFilesClipboardXmark.js";
const styles={linear:LinearFilesClipboardXmark};
function ClipboardXmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ClipboardXmark};
