import {createElement} from "react";
import {LinearFilesFileXmark} from "../icons/LinearFilesFileXmark.js";
const styles={linear:LinearFilesFileXmark};
function FileXmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileXmark};
