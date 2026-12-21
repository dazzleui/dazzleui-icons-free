import {createElement} from "react";
import {LinearImagesImagePortrait} from "../icons/LinearImagesImagePortrait.js";
const styles={linear:LinearImagesImagePortrait};
function ImagePortrait({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ImagePortrait};
