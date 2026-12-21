import {createElement} from "react";
import {LinearEditingTrashSlashAlt} from "../icons/LinearEditingTrashSlashAlt.js";
const styles={linear:LinearEditingTrashSlashAlt};
function TrashSlashAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TrashSlashAlt};
