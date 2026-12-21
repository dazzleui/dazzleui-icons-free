import {createElement} from "react";
import {LinearBusinessBriefcaseAlt3} from "../icons/LinearBusinessBriefcaseAlt3.js";
const styles={linear:LinearBusinessBriefcaseAlt3};
function BriefcaseAlt3({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BriefcaseAlt3};
