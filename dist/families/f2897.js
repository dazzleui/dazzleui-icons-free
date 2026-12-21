import {createElement} from "react";
import {LinearImagesImageSquare} from "../icons/LinearImagesImageSquare.js";
const styles={linear:LinearImagesImageSquare};
function ImageSquare({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ImageSquare};
