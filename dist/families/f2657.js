import {createElement} from "react";
import {LinearFilesFileArrowUpAlt} from "../icons/LinearFilesFileArrowUpAlt.js";
const styles={linear:LinearFilesFileArrowUpAlt};
function FileArrowUpAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileArrowUpAlt};
