import {createElement} from "react";
import {LinearFilesFile} from "../icons/LinearFilesFile.js";
const styles={linear:LinearFilesFile};
function File({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {File};
