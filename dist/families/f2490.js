import {createElement} from "react";
import {LinearEditingObjectsAlignTop} from "../icons/LinearEditingObjectsAlignTop.js";
const styles={linear:LinearEditingObjectsAlignTop};
function ObjectsAlignTop({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ObjectsAlignTop};
