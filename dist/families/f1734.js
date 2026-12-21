import {createElement} from "react";
import {LinearAlertSealQuestion} from "../icons/LinearAlertSealQuestion.js";
const styles={linear:LinearAlertSealQuestion};
function SealQuestion({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SealQuestion};
