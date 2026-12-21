import {createElement} from "react";
import {LinearSecurityUserLockAlt1} from "../icons/LinearSecurityUserLockAlt1.js";
const styles={linear:LinearSecurityUserLockAlt1};
function UserLockAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {UserLockAlt1};
