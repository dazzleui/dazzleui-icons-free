import {createElement} from "react";
import {LinearEditingObjectsAlignTopAlt} from "../icons/LinearEditingObjectsAlignTopAlt.js";
const styles={linear:LinearEditingObjectsAlignTopAlt};
function ObjectsAlignTopAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ObjectsAlignTopAlt};
