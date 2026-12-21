import {createElement} from "react";
import {LinearSecurityShieldSlash} from "../icons/LinearSecurityShieldSlash.js";
const styles={linear:LinearSecurityShieldSlash};
function ShieldSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ShieldSlash};
