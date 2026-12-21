import {createElement} from "react";
import {LinearFilesFileInfoAlt} from "../icons/LinearFilesFileInfoAlt.js";
const styles={linear:LinearFilesFileInfoAlt};
function FileInfoAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileInfoAlt};
