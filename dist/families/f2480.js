import {createElement} from "react";
import {LinearEditingObjectsAlignBottom} from "../icons/LinearEditingObjectsAlignBottom.js";
const styles={linear:LinearEditingObjectsAlignBottom};
function ObjectsAlignBottom({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ObjectsAlignBottom};
