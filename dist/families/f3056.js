import {createElement} from "react";
import {LinearMoneyScaleUnbalanced} from "../icons/LinearMoneyScaleUnbalanced.js";
const styles={linear:LinearMoneyScaleUnbalanced};
function ScaleUnbalanced({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ScaleUnbalanced};
