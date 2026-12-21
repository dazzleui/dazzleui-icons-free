import {createElement} from "react";
import {LinearEditingSquareMinus} from "../icons/LinearEditingSquareMinus.js";
const styles={linear:LinearEditingSquareMinus};
function SquareMinus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SquareMinus};
