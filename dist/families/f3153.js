import {createElement} from "react";
import {LinearSecurityShieldCheck} from "../icons/LinearSecurityShieldCheck.js";
const styles={linear:LinearSecurityShieldCheck};
function ShieldCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ShieldCheck};
