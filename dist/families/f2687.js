import {createElement} from "react";
import {LinearFilesFileMinusAlt} from "../icons/LinearFilesFileMinusAlt.js";
const styles={linear:LinearFilesFileMinusAlt};
function FileMinusAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileMinusAlt};
