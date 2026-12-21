import {createElement} from "react";
import {LinearSecurityLockAlt} from "../icons/LinearSecurityLockAlt.js";
const styles={linear:LinearSecurityLockAlt};
function LockAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LockAlt};
