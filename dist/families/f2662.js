import {createElement} from "react";
import {LinearFilesFileBookmarkAlt1} from "../icons/LinearFilesFileBookmarkAlt1.js";
const styles={linear:LinearFilesFileBookmarkAlt1};
function FileBookmarkAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileBookmarkAlt1};
