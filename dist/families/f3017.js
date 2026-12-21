import {createElement} from "react";
import {LinearMoneyCirclePercentage} from "../icons/LinearMoneyCirclePercentage.js";
const styles={linear:LinearMoneyCirclePercentage};
function CirclePercentage({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CirclePercentage};
