import {createElement} from "react";
import {LinearEditingTrashUndoAlt} from "../icons/LinearEditingTrashUndoAlt.js";
const styles={linear:LinearEditingTrashUndoAlt};
function TrashUndoAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TrashUndoAlt};
