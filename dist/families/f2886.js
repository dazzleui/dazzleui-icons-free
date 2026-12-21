import {createElement} from "react";
import {LinearImagesAperture} from "../icons/LinearImagesAperture.js";
const styles={linear:LinearImagesAperture};
function Aperture({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Aperture};
