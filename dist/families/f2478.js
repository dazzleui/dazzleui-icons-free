import {createElement} from "react";
import {LinearEditingMinus} from "../icons/LinearEditingMinus.js";
const styles={linear:LinearEditingMinus};
function Minus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Minus};
