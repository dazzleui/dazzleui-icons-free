import {createElement} from "react";
import {LinearFilesFileBookmarkAlt} from "../icons/LinearFilesFileBookmarkAlt.js";
const styles={linear:LinearFilesFileBookmarkAlt};
function FileBookmarkAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileBookmarkAlt};
