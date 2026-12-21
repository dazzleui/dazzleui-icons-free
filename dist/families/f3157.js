import {createElement} from "react";
import {LinearSecurityShieldKeyhole} from "../icons/LinearSecurityShieldKeyhole.js";
const styles={linear:LinearSecurityShieldKeyhole};
function ShieldKeyhole({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ShieldKeyhole};
