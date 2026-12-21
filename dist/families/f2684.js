import {createElement} from "react";
import {LinearFilesFileInfo} from "../icons/LinearFilesFileInfo.js";
const styles={linear:LinearFilesFileInfo};
function FileInfo({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileInfo};
