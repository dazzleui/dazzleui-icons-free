import {createElement} from "react";
import {LinearBusinessNoteSticky} from "../icons/LinearBusinessNoteSticky.js";
const styles={linear:LinearBusinessNoteSticky};
function NoteSticky({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {NoteSticky};
