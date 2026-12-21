import {createElement} from "react";
import {LinearFilesFolderArrowDown} from "../icons/LinearFilesFolderArrowDown.js";
const styles={linear:LinearFilesFolderArrowDown};
function FolderArrowDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FolderArrowDown};
