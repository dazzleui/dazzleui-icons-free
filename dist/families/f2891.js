import {createElement} from "react";
import {LinearImagesImagePen} from "../icons/LinearImagesImagePen.js";
const styles={linear:LinearImagesImagePen};
function ImagePen({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ImagePen};
