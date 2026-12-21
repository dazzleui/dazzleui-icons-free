import {createElement} from "react";
import {LinearFilesFileAlt} from "../icons/LinearFilesFileAlt.js";
const styles={linear:LinearFilesFileAlt};
function FileAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileAlt};
