import {createElement} from "react";
import {LinearFilesFolderArrowLeft} from "../icons/LinearFilesFolderArrowLeft.js";
const styles={linear:LinearFilesFolderArrowLeft};
function FolderArrowLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FolderArrowLeft};
