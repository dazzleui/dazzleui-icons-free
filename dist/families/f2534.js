import {createElement} from "react";
import {LinearEditingTrashPlus} from "../icons/LinearEditingTrashPlus.js";
const styles={linear:LinearEditingTrashPlus};
function TrashPlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TrashPlus};
