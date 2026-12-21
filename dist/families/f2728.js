import {createElement} from "react";
import {LinearFilesFolderLock} from "../icons/LinearFilesFolderLock.js";
const styles={linear:LinearFilesFolderLock};
function FolderLock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FolderLock};
