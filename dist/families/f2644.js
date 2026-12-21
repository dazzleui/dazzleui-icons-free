import {createElement} from "react";
import {LinearFilesClipboardTextAlt} from "../icons/LinearFilesClipboardTextAlt.js";
const styles={linear:LinearFilesClipboardTextAlt};
function ClipboardTextAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ClipboardTextAlt};
