import {createElement} from "react";
import {LinearFilesFileShredder} from "../icons/LinearFilesFileShredder.js";
const styles={linear:LinearFilesFileShredder};
function FileShredder({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileShredder};
