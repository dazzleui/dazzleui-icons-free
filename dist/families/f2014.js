import {createElement} from "react";
import {LinearBusinessBullseyeArrow} from "../icons/LinearBusinessBullseyeArrow.js";
const styles={linear:LinearBusinessBullseyeArrow};
function BullseyeArrow({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BullseyeArrow};
