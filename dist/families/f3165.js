import {createElement} from "react";
import {LinearSecurityUnlockAlt} from "../icons/LinearSecurityUnlockAlt.js";
const styles={linear:LinearSecurityUnlockAlt};
function UnlockAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {UnlockAlt};
