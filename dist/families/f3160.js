import {createElement} from "react";
import {LinearSecurityShieldSlashAlt1} from "../icons/LinearSecurityShieldSlashAlt1.js";
const styles={linear:LinearSecurityShieldSlashAlt1};
function ShieldSlashAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ShieldSlashAlt1};
