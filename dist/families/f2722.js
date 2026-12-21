import {createElement} from "react";
import {LinearFilesFolderBlock} from "../icons/LinearFilesFolderBlock.js";
const styles={linear:LinearFilesFolderBlock};
function FolderBlock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FolderBlock};
