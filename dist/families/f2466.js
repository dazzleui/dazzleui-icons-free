import {createElement} from "react";
import {LinearEditingGridHorizontal} from "../icons/LinearEditingGridHorizontal.js";
const styles={linear:LinearEditingGridHorizontal};
function GridHorizontal({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {GridHorizontal};
