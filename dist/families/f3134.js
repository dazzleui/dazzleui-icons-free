import {createElement} from "react";
import {LinearSecurityFileLock} from "../icons/LinearSecurityFileLock.js";
const styles={linear:LinearSecurityFileLock};
function FileLock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileLock};
