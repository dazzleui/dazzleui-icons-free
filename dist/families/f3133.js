import {createElement} from "react";
import {LinearSecurityFileLockAlt} from "../icons/LinearSecurityFileLockAlt.js";
const styles={linear:LinearSecurityFileLockAlt};
function FileLockAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileLockAlt};
