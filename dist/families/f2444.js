import {createElement} from "react";
import {LinearEditingCropSimple} from "../icons/LinearEditingCropSimple.js";
const styles={linear:LinearEditingCropSimple};
function CropSimple({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CropSimple};
