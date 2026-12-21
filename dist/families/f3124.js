import {createElement} from "react";
import {LinearSecurityBugSlash} from "../icons/LinearSecurityBugSlash.js";
const styles={linear:LinearSecurityBugSlash};
function BugSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BugSlash};
