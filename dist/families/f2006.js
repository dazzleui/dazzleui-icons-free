import {createElement} from "react";
import {LinearBusinessBriefcaseAlt1} from "../icons/LinearBusinessBriefcaseAlt1.js";
const styles={linear:LinearBusinessBriefcaseAlt1};
function BriefcaseAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BriefcaseAlt1};
