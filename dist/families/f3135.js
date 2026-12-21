import {createElement} from "react";
import {LinearSecurityFileShieldAlt1} from "../icons/LinearSecurityFileShieldAlt1.js";
const styles={linear:LinearSecurityFileShieldAlt1};
function FileShieldAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileShieldAlt1};
