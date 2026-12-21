import {createElement} from "react";
import {LinearAutomotiveTrainTram} from "../icons/LinearAutomotiveTrainTram.js";
const styles={linear:LinearAutomotiveTrainTram};
function TrainTram({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TrainTram};
