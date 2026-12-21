import {createElement} from "react";
import {LinearEditingPenRuler} from "../icons/LinearEditingPenRuler.js";
const styles={linear:LinearEditingPenRuler};
function PenRuler({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PenRuler};
