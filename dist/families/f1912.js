import {createElement} from "react";
import {LinearAutomotiveTrain} from "../icons/LinearAutomotiveTrain.js";
const styles={linear:LinearAutomotiveTrain};
function Train({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Train};
