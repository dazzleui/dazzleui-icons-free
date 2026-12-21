import {createElement} from "react";
import {LinearBusinessBriefcaseAlt} from "../icons/LinearBusinessBriefcaseAlt.js";
const styles={linear:LinearBusinessBriefcaseAlt};
function BriefcaseAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BriefcaseAlt};
