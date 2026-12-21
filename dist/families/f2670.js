import {createElement} from "react";
import {LinearFilesFileCopy} from "../icons/LinearFilesFileCopy.js";
const styles={linear:LinearFilesFileCopy};
function FileCopy({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileCopy};
