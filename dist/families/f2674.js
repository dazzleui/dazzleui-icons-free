import {createElement} from "react";
import {LinearFilesFileExclamationAlt1} from "../icons/LinearFilesFileExclamationAlt1.js";
const styles={linear:LinearFilesFileExclamationAlt1};
function FileExclamationAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileExclamationAlt1};
