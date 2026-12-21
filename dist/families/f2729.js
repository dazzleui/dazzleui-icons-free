import {createElement} from "react";
import {LinearFilesFolderMinus} from "../icons/LinearFilesFolderMinus.js";
const styles={linear:LinearFilesFolderMinus};
function FolderMinus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FolderMinus};
