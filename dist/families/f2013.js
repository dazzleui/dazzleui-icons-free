import {createElement} from "react";
import {LinearBusinessBriefcase} from "../icons/LinearBusinessBriefcase.js";
const styles={linear:LinearBusinessBriefcase};
function Briefcase({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Briefcase};
