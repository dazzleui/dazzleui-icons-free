import {createElement} from "react";
import {LinearFilesFileSlash} from "../icons/LinearFilesFileSlash.js";
const styles={linear:LinearFilesFileSlash};
function FileSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileSlash};
