import {createElement} from "react";
import {LinearMedicalHealthHeartAlt} from "../icons/LinearMedicalHealthHeartAlt.js";
const styles={linear:LinearMedicalHealthHeartAlt};
function HeartAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HeartAlt};
