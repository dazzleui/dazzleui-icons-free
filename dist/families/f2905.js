import {createElement} from "react";
import {LinearMapsDiamondTurnRight} from "../icons/LinearMapsDiamondTurnRight.js";
const styles={linear:LinearMapsDiamondTurnRight};
function DiamondTurnRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DiamondTurnRight};
