import {createElement} from "react";
import {LinearMedicalHealthIdCardClip} from "../icons/LinearMedicalHealthIdCardClip.js";
const styles={linear:LinearMedicalHealthIdCardClip};
function IdCardClip({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {IdCardClip};
