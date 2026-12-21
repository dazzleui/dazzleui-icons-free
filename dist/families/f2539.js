import {createElement} from "react";
import {LinearEditingTrashXmarkAlt} from "../icons/LinearEditingTrashXmarkAlt.js";
const styles={linear:LinearEditingTrashXmarkAlt};
function TrashXmarkAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TrashXmarkAlt};
