import {createElement} from "react";
import {LinearEducationAward} from "../icons/LinearEducationAward.js";
const styles={linear:LinearEducationAward};
function Award({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Award};
