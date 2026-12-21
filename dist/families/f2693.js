import {createElement} from "react";
import {LinearFilesFilePlusAlt} from "../icons/LinearFilesFilePlusAlt.js";
const styles={linear:LinearFilesFilePlusAlt};
function FilePlusAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FilePlusAlt};
