import {createElement} from "react";
import {LinearFilesFileArrowDown} from "../icons/LinearFilesFileArrowDown.js";
const styles={linear:LinearFilesFileArrowDown};
function FileArrowDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileArrowDown};
