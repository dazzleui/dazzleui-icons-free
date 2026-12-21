import {createElement} from "react";
import {LinearSecurityShieldExclamation} from "../icons/LinearSecurityShieldExclamation.js";
const styles={linear:LinearSecurityShieldExclamation};
function ShieldExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ShieldExclamation};
