import {createElement} from "react";
import {LinearEditingPaintRoller} from "../icons/LinearEditingPaintRoller.js";
const styles={linear:LinearEditingPaintRoller};
function PaintRoller({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PaintRoller};
