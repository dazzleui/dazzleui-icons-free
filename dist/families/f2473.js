import {createElement} from "react";
import {LinearEditingGripLinesVertical} from "../icons/LinearEditingGripLinesVertical.js";
const styles={linear:LinearEditingGripLinesVertical};
function GripLinesVertical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {GripLinesVertical};
