import {createElement} from "react";
import {LinearImagesColors} from "../icons/LinearImagesColors.js";
const styles={linear:LinearImagesColors};
function Colors({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Colors};
