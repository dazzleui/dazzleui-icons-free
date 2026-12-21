import {createElement} from "react";
import {LinearFilesFileArrowDownAlt} from "../icons/LinearFilesFileArrowDownAlt.js";
const styles={linear:LinearFilesFileArrowDownAlt};
function FileArrowDownAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileArrowDownAlt};
