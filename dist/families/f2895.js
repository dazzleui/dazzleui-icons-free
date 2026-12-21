import {createElement} from "react";
import {LinearImagesImageSquareCheck} from "../icons/LinearImagesImageSquareCheck.js";
const styles={linear:LinearImagesImageSquareCheck};
function ImageSquareCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ImageSquareCheck};
