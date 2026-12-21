import {createElement} from "react";
import {LinearSecurityLockSlash} from "../icons/LinearSecurityLockSlash.js";
const styles={linear:LinearSecurityLockSlash};
function LockSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LockSlash};
