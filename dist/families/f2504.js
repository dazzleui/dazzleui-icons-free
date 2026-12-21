import {createElement} from "react";
import {LinearEditingPenSquare} from "../icons/LinearEditingPenSquare.js";
const styles={linear:LinearEditingPenSquare};
function PenSquare({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PenSquare};
