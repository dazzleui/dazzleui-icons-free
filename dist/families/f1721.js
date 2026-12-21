import {createElement} from "react";
import {LinearAlertCircleQuestion} from "../icons/LinearAlertCircleQuestion.js";
const styles={linear:LinearAlertCircleQuestion};
function CircleQuestion({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CircleQuestion};
