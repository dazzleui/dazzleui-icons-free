import {createElement} from "react";
import {LinearFilesFileRedo} from "../icons/LinearFilesFileRedo.js";
const styles={linear:LinearFilesFileRedo};
function FileRedo({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileRedo};
