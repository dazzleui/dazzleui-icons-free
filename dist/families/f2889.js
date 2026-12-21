import {createElement} from "react";
import {LinearImagesImageCircle} from "../icons/LinearImagesImageCircle.js";
const styles={linear:LinearImagesImageCircle};
function ImageCircle({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ImageCircle};
