import {createElement} from "react";
import {LinearFilesFolderArrowRight} from "../icons/LinearFilesFolderArrowRight.js";
const styles={linear:LinearFilesFolderArrowRight};
function FolderArrowRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FolderArrowRight};
