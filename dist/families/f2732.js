import {createElement} from "react";
import {LinearFilesFolderSearch} from "../icons/LinearFilesFolderSearch.js";
const styles={linear:LinearFilesFolderSearch};
function FolderSearch({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FolderSearch};
