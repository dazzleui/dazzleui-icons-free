import {createElement} from "react";
import {LinearSecurityShieldSlashAlt} from "../icons/LinearSecurityShieldSlashAlt.js";
const styles={linear:LinearSecurityShieldSlashAlt};
function ShieldSlashAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ShieldSlashAlt};
