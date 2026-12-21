import {createElement} from "react";
import {LinearSecurityShieldXmark} from "../icons/LinearSecurityShieldXmark.js";
const styles={linear:LinearSecurityShieldXmark};
function ShieldXmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ShieldXmark};
