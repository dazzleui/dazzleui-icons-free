import {createElement} from "react";
import {LinearSecurityShieldMinus} from "../icons/LinearSecurityShieldMinus.js";
const styles={linear:LinearSecurityShieldMinus};
function ShieldMinus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ShieldMinus};
