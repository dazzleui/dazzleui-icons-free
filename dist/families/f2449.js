import {createElement} from "react";
import {LinearEditingDeleteRight} from "../icons/LinearEditingDeleteRight.js";
const styles={linear:LinearEditingDeleteRight};
function DeleteRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DeleteRight};
