import {createElement} from "react";
import {LinearMedicalHealthWavePulse} from "../icons/LinearMedicalHealthWavePulse.js";
const styles={linear:LinearMedicalHealthWavePulse};
function WavePulse({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {WavePulse};
