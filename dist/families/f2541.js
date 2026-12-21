import {createElement} from "react";
import {LinearEditingTrash} from "../icons/LinearEditingTrash.js";
const styles={linear:LinearEditingTrash};
function Trash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Trash};
