import {createElement} from "react";
import {LinearEditingGridDividers} from "../icons/LinearEditingGridDividers.js";
const styles={linear:LinearEditingGridDividers};
function GridDividers({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {GridDividers};
