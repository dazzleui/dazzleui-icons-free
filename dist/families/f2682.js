import {createElement} from "react";
import {LinearFilesFileInfoAlt1} from "../icons/LinearFilesFileInfoAlt1.js";
const styles={linear:LinearFilesFileInfoAlt1};
function FileInfoAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileInfoAlt1};
