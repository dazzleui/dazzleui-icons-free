import {createElement} from "react";
import {LinearSecurityShieldAlt} from "../icons/LinearSecurityShieldAlt.js";
const styles={linear:LinearSecurityShieldAlt};
function ShieldAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ShieldAlt};
