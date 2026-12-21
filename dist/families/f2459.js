import {createElement} from "react";
import {LinearEditingDrawSquare} from "../icons/LinearEditingDrawSquare.js";
const styles={linear:LinearEditingDrawSquare};
function DrawSquare({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DrawSquare};
