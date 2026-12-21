import {createElement} from "react";
import {LinearEditingObjectsAlignCenterHorizontalAlt} from "../icons/LinearEditingObjectsAlignCenterHorizontalAlt.js";
const styles={linear:LinearEditingObjectsAlignCenterHorizontalAlt};
function ObjectsAlignCenterHorizontalAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ObjectsAlignCenterHorizontalAlt};
