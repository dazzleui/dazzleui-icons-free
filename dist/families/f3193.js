import {createElement} from "react";
import {LinearShapesHeartHalf} from "../icons/LinearShapesHeartHalf.js";
const styles={linear:LinearShapesHeartHalf};
function HeartHalf({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HeartHalf};
