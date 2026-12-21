import {createElement} from "react";
import {LinearEditingPenField} from "../icons/LinearEditingPenField.js";
const styles={linear:LinearEditingPenField};
function PenField({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PenField};
