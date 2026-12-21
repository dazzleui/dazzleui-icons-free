import {createElement} from "react";
import {LinearAlertQuestion} from "../icons/LinearAlertQuestion.js";
const styles={linear:LinearAlertQuestion};
function Question({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Question};
