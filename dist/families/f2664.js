import {createElement} from "react";
import {LinearFilesFileBookmark} from "../icons/LinearFilesFileBookmark.js";
const styles={linear:LinearFilesFileBookmark};
function FileBookmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileBookmark};
