import {createElement} from "react";
import {LinearFilesFileCheckAlt1} from "../icons/LinearFilesFileCheckAlt1.js";
const styles={linear:LinearFilesFileCheckAlt1};
function FileCheckAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileCheckAlt1};
