import {createElement} from "react";
import {LinearFilesFolderUser} from "../icons/LinearFilesFolderUser.js";
const styles={linear:LinearFilesFolderUser};
function FolderUser({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FolderUser};
