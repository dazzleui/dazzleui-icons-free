import {createElement} from "react";
import {LinearFilesFiles} from "../icons/LinearFilesFiles.js";
const styles={linear:LinearFilesFiles};
function Files({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Files};
