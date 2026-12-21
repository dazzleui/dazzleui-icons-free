import {createElement} from "react";
import {LinearFilesFileHeartAlt1} from "../icons/LinearFilesFileHeartAlt1.js";
const styles={linear:LinearFilesFileHeartAlt1};
function FileHeartAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileHeartAlt1};
