import {createElement} from "react";
import {LinearBusinessBadgeCheck} from "../icons/LinearBusinessBadgeCheck.js";
const styles={linear:LinearBusinessBadgeCheck};
function BadgeCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BadgeCheck};
