import {createElement} from "react";
import {LinearFilesFileDollarAlt} from "../icons/LinearFilesFileDollarAlt.js";
const styles={linear:LinearFilesFileDollarAlt};
function FileDollarAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileDollarAlt};
