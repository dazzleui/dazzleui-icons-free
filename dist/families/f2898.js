import {createElement} from "react";
import {LinearImagesImageUser} from "../icons/LinearImagesImageUser.js";
const styles={linear:LinearImagesImageUser};
function ImageUser({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ImageUser};
