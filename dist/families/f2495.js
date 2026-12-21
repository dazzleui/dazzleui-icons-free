import {createElement} from "react";
import {LinearEditingPenCircle} from "../icons/LinearEditingPenCircle.js";
const styles={linear:LinearEditingPenCircle};
function PenCircle({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PenCircle};
