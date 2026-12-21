import {createElement} from "react";
import {LinearFilesFolder} from "../icons/LinearFilesFolder.js";
const styles={linear:LinearFilesFolder};
function Folder({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Folder};
