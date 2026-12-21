import {createElement} from "react";
import {LinearEditingPaintbrush} from "../icons/LinearEditingPaintbrush.js";
const styles={linear:LinearEditingPaintbrush};
function Paintbrush({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Paintbrush};
