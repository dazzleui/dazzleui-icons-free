import {createElement} from "react";
import {LinearEditingObjectsAlignCenterHorizontal} from "../icons/LinearEditingObjectsAlignCenterHorizontal.js";
const styles={linear:LinearEditingObjectsAlignCenterHorizontal};
function ObjectsAlignCenterHorizontal({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ObjectsAlignCenterHorizontal};
