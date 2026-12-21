import {createElement} from "react";
import {LinearFilesFloppyDisk} from "../icons/LinearFilesFloppyDisk.js";
const styles={linear:LinearFilesFloppyDisk};
function FloppyDisk({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FloppyDisk};
