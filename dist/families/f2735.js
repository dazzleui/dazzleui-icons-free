import {createElement} from "react";
import {LinearFilesFolderXmark} from "../icons/LinearFilesFolderXmark.js";
const styles={linear:LinearFilesFolderXmark};
function FolderXmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FolderXmark};
