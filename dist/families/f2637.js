import {createElement} from "react";
import {LinearFilesClipboardArrowDown} from "../icons/LinearFilesClipboardArrowDown.js";
const styles={linear:LinearFilesClipboardArrowDown};
function ClipboardArrowDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ClipboardArrowDown};
