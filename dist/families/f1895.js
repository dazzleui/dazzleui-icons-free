import {createElement} from "react";
import {LinearArrowsUpload} from "../icons/LinearArrowsUpload.js";
const styles={linear:LinearArrowsUpload};
function Upload({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Upload};
