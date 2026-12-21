import {createElement} from "react";
import {LinearEditingTrashXmark} from "../icons/LinearEditingTrashXmark.js";
const styles={linear:LinearEditingTrashXmark};
function TrashXmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TrashXmark};
