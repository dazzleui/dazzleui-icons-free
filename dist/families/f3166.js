import {createElement} from "react";
import {LinearSecurityUnlock} from "../icons/LinearSecurityUnlock.js";
const styles={linear:LinearSecurityUnlock};
function Unlock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Unlock};
