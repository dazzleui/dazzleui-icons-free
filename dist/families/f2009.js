import {createElement} from "react";
import {LinearBusinessBriefcaseAlt4} from "../icons/LinearBusinessBriefcaseAlt4.js";
const styles={linear:LinearBusinessBriefcaseAlt4};
function BriefcaseAlt4({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BriefcaseAlt4};
