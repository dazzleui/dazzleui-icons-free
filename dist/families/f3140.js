import {createElement} from "react";
import {LinearSecurityFirewall} from "../icons/LinearSecurityFirewall.js";
const styles={linear:LinearSecurityFirewall};
function Firewall({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Firewall};
