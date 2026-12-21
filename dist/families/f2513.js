import {createElement} from "react";
import {LinearEditingScribble} from "../icons/LinearEditingScribble.js";
const styles={linear:LinearEditingScribble};
function Scribble({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Scribble};
