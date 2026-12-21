import {createElement} from "react";
import {LinearFilesFolderCheck} from "../icons/LinearFilesFolderCheck.js";
const styles={linear:LinearFilesFolderCheck};
function FolderCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FolderCheck};
