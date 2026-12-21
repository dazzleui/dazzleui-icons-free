import {createElement} from "react";
import {LinearHalloweenCandleHolder} from "../icons/LinearHalloweenCandleHolder.js";
const styles={linear:LinearHalloweenCandleHolder};
function CandleHolder({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CandleHolder};
