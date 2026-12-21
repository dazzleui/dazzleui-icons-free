import {createElement} from "react";
import {LinearFilesFilePencilAlt1} from "../icons/LinearFilesFilePencilAlt1.js";
const styles={linear:LinearFilesFilePencilAlt1};
function FilePencilAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FilePencilAlt1};
