import {createElement} from "react";
import {LinearSecurityLock} from "../icons/LinearSecurityLock.js";
const styles={linear:LinearSecurityLock};
function Lock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Lock};
