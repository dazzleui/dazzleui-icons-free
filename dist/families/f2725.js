import {createElement} from "react";
import {LinearFilesFolderHeart} from "../icons/LinearFilesFolderHeart.js";
const styles={linear:LinearFilesFolderHeart};
function FolderHeart({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FolderHeart};
