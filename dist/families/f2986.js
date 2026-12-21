import {createElement} from "react";
import {LinearMedicalHealthMicroscope} from "../icons/LinearMedicalHealthMicroscope.js";
const styles={linear:LinearMedicalHealthMicroscope};
function Microscope({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Microscope};
