import {createElement} from "react";
import {LinearSecurityFileShieldAlt} from "../icons/LinearSecurityFileShieldAlt.js";
const styles={linear:LinearSecurityFileShieldAlt};
function FileShieldAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileShieldAlt};
