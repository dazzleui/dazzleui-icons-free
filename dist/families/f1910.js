import {createElement} from "react";
import {LinearAutomotiveTrainTrack} from "../icons/LinearAutomotiveTrainTrack.js";
const styles={linear:LinearAutomotiveTrainTrack};
function TrainTrack({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TrainTrack};
