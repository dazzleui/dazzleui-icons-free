import {createElement} from "react";
import {LinearImagesImagesUser} from "../icons/LinearImagesImagesUser.js";
const styles={linear:LinearImagesImagesUser};
function ImagesUser({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ImagesUser};
