import {createElement} from "react";
import {LinearFilesFileRedoAlt1} from "../icons/LinearFilesFileRedoAlt1.js";
const styles={linear:LinearFilesFileRedoAlt1};
function FileRedoAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileRedoAlt1};
