import {createElement} from "react";
import {LinearFilesFilePlus} from "../icons/LinearFilesFilePlus.js";
const styles={linear:LinearFilesFilePlus};
function FilePlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FilePlus};
