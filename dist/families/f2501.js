import {createElement} from "react";
import {LinearEditingPenNib} from "../icons/LinearEditingPenNib.js";
const styles={linear:LinearEditingPenNib};
function PenNib({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PenNib};
