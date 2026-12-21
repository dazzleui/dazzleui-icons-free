import {createElement} from "react";
import {LinearSpinnersTurnOff} from "../icons/LinearSpinnersTurnOff.js";
const styles={linear:LinearSpinnersTurnOff};
function TurnOff({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TurnOff};
