import {createElement} from "react";
import {LinearEditingObjectsAlignRightAlt} from "../icons/LinearEditingObjectsAlignRightAlt.js";
const styles={linear:LinearEditingObjectsAlignRightAlt};
function ObjectsAlignRightAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ObjectsAlignRightAlt};
