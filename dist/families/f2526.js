import {createElement} from "react";
import {LinearEditingTrashBlank} from "../icons/LinearEditingTrashBlank.js";
const styles={linear:LinearEditingTrashBlank};
function TrashBlank({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TrashBlank};
