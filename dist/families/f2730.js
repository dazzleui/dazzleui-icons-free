import {createElement} from "react";
import {LinearFilesFolderPlus} from "../icons/LinearFilesFolderPlus.js";
const styles={linear:LinearFilesFolderPlus};
function FolderPlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FolderPlus};
