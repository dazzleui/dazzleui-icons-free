import {createElement} from "react";
import {LinearEducationNotes} from "../icons/LinearEducationNotes.js";
const styles={linear:LinearEducationNotes};
function Notes({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Notes};
