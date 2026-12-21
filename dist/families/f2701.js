import {createElement} from "react";
import {LinearFilesFileSearchAlt1} from "../icons/LinearFilesFileSearchAlt1.js";
const styles={linear:LinearFilesFileSearchAlt1};
function FileSearchAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileSearchAlt1};
