import {createElement} from "react";
import {LinearHalloweenHockeyMask} from "../icons/LinearHalloweenHockeyMask.js";
const styles={linear:LinearHalloweenHockeyMask};
function HockeyMask({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HockeyMask};
