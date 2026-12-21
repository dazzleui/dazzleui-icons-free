import {createElement} from "react";
import {LinearEditingObjectsColumn} from "../icons/LinearEditingObjectsColumn.js";
const styles={linear:LinearEditingObjectsColumn};
function ObjectsColumn({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ObjectsColumn};
