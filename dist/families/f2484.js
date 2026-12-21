import {createElement} from "react";
import {LinearEditingObjectsAlignCenterVertical} from "../icons/LinearEditingObjectsAlignCenterVertical.js";
const styles={linear:LinearEditingObjectsAlignCenterVertical};
function ObjectsAlignCenterVertical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ObjectsAlignCenterVertical};
