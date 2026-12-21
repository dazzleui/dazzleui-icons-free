import {createElement} from "react";
import {LinearSecurityFileShield} from "../icons/LinearSecurityFileShield.js";
const styles={linear:LinearSecurityFileShield};
function FileShield({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileShield};
