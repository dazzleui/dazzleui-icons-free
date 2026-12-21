import {createElement} from "react";
import {LinearFilesFileLink} from "../icons/LinearFilesFileLink.js";
const styles={linear:LinearFilesFileLink};
function FileLink({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileLink};
