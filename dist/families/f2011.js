import {createElement} from "react";
import {LinearBusinessBriefcaseDollar} from "../icons/LinearBusinessBriefcaseDollar.js";
const styles={linear:LinearBusinessBriefcaseDollar};
function BriefcaseDollar({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BriefcaseDollar};
