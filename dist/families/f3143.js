import {createElement} from "react";
import {LinearSecurityKeyAlt} from "../icons/LinearSecurityKeyAlt.js";
const styles={linear:LinearSecurityKeyAlt};
function KeyAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {KeyAlt};
