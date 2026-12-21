import {createElement} from "react";
import {LinearFilesFileXmarkAlt} from "../icons/LinearFilesFileXmarkAlt.js";
const styles={linear:LinearFilesFileXmarkAlt};
function FileXmarkAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileXmarkAlt};
