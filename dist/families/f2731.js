import {createElement} from "react";
import {LinearFilesFolderQuestion} from "../icons/LinearFilesFolderQuestion.js";
const styles={linear:LinearFilesFolderQuestion};
function FolderQuestion({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FolderQuestion};
