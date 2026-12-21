import {createElement} from "react";
import {LinearEditingRectanglesMixed} from "../icons/LinearEditingRectanglesMixed.js";
const styles={linear:LinearEditingRectanglesMixed};
function RectanglesMixed({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {RectanglesMixed};
