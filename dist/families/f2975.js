import {createElement} from "react";
import {LinearMedicalHealthCircleRadiation} from "../icons/LinearMedicalHealthCircleRadiation.js";
const styles={linear:LinearMedicalHealthCircleRadiation};
function CircleRadiation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CircleRadiation};
