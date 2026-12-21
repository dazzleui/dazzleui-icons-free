import {createElement} from "react";
import {LinearEditingCircleDotsVertical} from "../icons/LinearEditingCircleDotsVertical.js";
const styles={linear:LinearEditingCircleDotsVertical};
function CircleDotsVertical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CircleDotsVertical};
