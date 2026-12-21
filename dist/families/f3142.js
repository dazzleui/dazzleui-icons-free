import {createElement} from "react";
import {LinearSecurityIdCard} from "../icons/LinearSecurityIdCard.js";
const styles={linear:LinearSecurityIdCard};
function IdCard({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {IdCard};
