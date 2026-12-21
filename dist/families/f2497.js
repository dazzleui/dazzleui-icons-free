import {createElement} from "react";
import {LinearEditingPenClip} from "../icons/LinearEditingPenClip.js";
const styles={linear:LinearEditingPenClip};
function PenClip({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PenClip};
