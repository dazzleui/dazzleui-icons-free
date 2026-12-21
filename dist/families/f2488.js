import {createElement} from "react";
import {LinearEditingObjectsAlignRight} from "../icons/LinearEditingObjectsAlignRight.js";
const styles={linear:LinearEditingObjectsAlignRight};
function ObjectsAlignRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ObjectsAlignRight};
