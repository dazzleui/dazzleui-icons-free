import {createElement} from "react";
import {LinearFilesFileUser} from "../icons/LinearFilesFileUser.js";
const styles={linear:LinearFilesFileUser};
function FileUser({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileUser};
