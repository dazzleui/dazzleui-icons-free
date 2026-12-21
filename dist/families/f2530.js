import {createElement} from "react";
import {LinearEditingTrashClock} from "../icons/LinearEditingTrashClock.js";
const styles={linear:LinearEditingTrashClock};
function TrashClock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TrashClock};
