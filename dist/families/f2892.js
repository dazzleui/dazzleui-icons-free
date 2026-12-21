import {createElement} from "react";
import {LinearImagesImagePlus} from "../icons/LinearImagesImagePlus.js";
const styles={linear:LinearImagesImagePlus};
function ImagePlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ImagePlus};
