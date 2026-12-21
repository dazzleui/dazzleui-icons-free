import {createElement} from "react";
import {LinearEditingTrashCheckAlt} from "../icons/LinearEditingTrashCheckAlt.js";
const styles={linear:LinearEditingTrashCheckAlt};
function TrashCheckAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TrashCheckAlt};
