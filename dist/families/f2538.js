import {createElement} from "react";
import {LinearEditingTrashUndo} from "../icons/LinearEditingTrashUndo.js";
const styles={linear:LinearEditingTrashUndo};
function TrashUndo({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TrashUndo};
