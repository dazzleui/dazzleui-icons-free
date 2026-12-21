import {createElement} from "react";
import {LinearSecurityUserLock} from "../icons/LinearSecurityUserLock.js";
const styles={linear:LinearSecurityUserLock};
function UserLock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {UserLock};
