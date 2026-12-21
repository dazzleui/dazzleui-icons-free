import {createElement} from "react";
import {LinearBusinessPaperclipSlashAlt} from "../icons/LinearBusinessPaperclipSlashAlt.js";
const styles={linear:LinearBusinessPaperclipSlashAlt};
function PaperclipSlashAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PaperclipSlashAlt};
