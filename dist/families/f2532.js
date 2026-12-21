import {createElement} from "react";
import {LinearEditingTrashList} from "../icons/LinearEditingTrashList.js";
const styles={linear:LinearEditingTrashList};
function TrashList({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TrashList};
