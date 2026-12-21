import {createElement} from "react";
import {LinearSecurityShieldAlt1} from "../icons/LinearSecurityShieldAlt1.js";
const styles={linear:LinearSecurityShieldAlt1};
function ShieldAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ShieldAlt1};
