import {createElement} from "react";
import {LinearHalloweenCandyCorn} from "../icons/LinearHalloweenCandyCorn.js";
const styles={linear:LinearHalloweenCandyCorn};
function CandyCorn({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CandyCorn};
