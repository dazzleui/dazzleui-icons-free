import {createElement} from "react";
import {LinearHalloweenCandleStand} from "../icons/LinearHalloweenCandleStand.js";
const styles={linear:LinearHalloweenCandleStand};
function CandleStand({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CandleStand};
