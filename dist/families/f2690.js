import {createElement} from "react";
import {LinearFilesFilePencilAlt} from "../icons/LinearFilesFilePencilAlt.js";
const styles={linear:LinearFilesFilePencilAlt};
function FilePencilAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FilePencilAlt};
