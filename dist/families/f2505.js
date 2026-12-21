import {createElement} from "react";
import {LinearEditingPenSwirl} from "../icons/LinearEditingPenSwirl.js";
const styles={linear:LinearEditingPenSwirl};
function PenSwirl({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PenSwirl};
