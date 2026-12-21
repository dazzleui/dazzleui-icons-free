import {createElement} from "react";
import {LinearSecurityFileLockAlt1} from "../icons/LinearSecurityFileLockAlt1.js";
const styles={linear:LinearSecurityFileLockAlt1};
function FileLockAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileLockAlt1};
