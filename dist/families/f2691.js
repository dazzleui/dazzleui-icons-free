import {createElement} from "react";
import {LinearFilesFilePencil} from "../icons/LinearFilesFilePencil.js";
const styles={linear:LinearFilesFilePencil};
function FilePencil({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FilePencil};
