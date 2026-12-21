import {createElement} from "react";
import {LinearEditingObjectsAlignBottomAlt} from "../icons/LinearEditingObjectsAlignBottomAlt.js";
const styles={linear:LinearEditingObjectsAlignBottomAlt};
function ObjectsAlignBottomAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ObjectsAlignBottomAlt};
