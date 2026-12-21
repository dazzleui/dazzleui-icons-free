import {createElement} from "react";
import {LinearFilesFileHeartAlt} from "../icons/LinearFilesFileHeartAlt.js";
const styles={linear:LinearFilesFileHeartAlt};
function FileHeartAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileHeartAlt};
