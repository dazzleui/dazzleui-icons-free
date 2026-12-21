import {createElement} from "react";
import {LinearFilesFileGraph} from "../icons/LinearFilesFileGraph.js";
const styles={linear:LinearFilesFileGraph};
function FileGraph({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileGraph};
