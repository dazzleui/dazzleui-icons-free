import {createElement} from "react";
import {LinearEditingPencil} from "../icons/LinearEditingPencil.js";
const styles={linear:LinearEditingPencil};
function Pencil({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Pencil};
