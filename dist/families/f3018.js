import {createElement} from "react";
import {LinearMoneyCircleYen} from "../icons/LinearMoneyCircleYen.js";
const styles={linear:LinearMoneyCircleYen};
function CircleYen({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CircleYen};
