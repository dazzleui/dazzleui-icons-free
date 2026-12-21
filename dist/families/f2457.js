import {createElement} from "react";
import {LinearEditingDotsVertical} from "../icons/LinearEditingDotsVertical.js";
const styles={linear:LinearEditingDotsVertical};
function DotsVertical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DotsVertical};
