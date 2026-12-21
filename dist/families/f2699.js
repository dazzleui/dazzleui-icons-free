import {createElement} from "react";
import {LinearFilesFileRedoAlt} from "../icons/LinearFilesFileRedoAlt.js";
const styles={linear:LinearFilesFileRedoAlt};
function FileRedoAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileRedoAlt};
