import {createElement} from "react";
import {LinearEducationBackpack} from "../icons/LinearEducationBackpack.js";
const styles={linear:LinearEducationBackpack};
function Backpack({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Backpack};
