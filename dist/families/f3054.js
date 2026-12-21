import {createElement} from "react";
import {LinearMoneyScaleBalanced} from "../icons/LinearMoneyScaleBalanced.js";
const styles={linear:LinearMoneyScaleBalanced};
function ScaleBalanced({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ScaleBalanced};
