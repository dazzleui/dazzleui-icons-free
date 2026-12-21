import {createElement} from "react";
import {LinearEditingTrashAlt} from "../icons/LinearEditingTrashAlt.js";
const styles={linear:LinearEditingTrashAlt};
function TrashAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TrashAlt};
