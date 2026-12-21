import {createElement} from "react";
import {LinearFilesFileMinusAlt1} from "../icons/LinearFilesFileMinusAlt1.js";
const styles={linear:LinearFilesFileMinusAlt1};
function FileMinusAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileMinusAlt1};
