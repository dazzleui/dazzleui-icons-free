import {createElement} from "react";
import {LinearFilesFileSearchAlt} from "../icons/LinearFilesFileSearchAlt.js";
const styles={linear:LinearFilesFileSearchAlt};
function FileSearchAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileSearchAlt};
