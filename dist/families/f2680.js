import {createElement} from "react";
import {LinearFilesFileHeart} from "../icons/LinearFilesFileHeart.js";
const styles={linear:LinearFilesFileHeart};
function FileHeart({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileHeart};
