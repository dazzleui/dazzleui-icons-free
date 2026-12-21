import {createElement} from "react";
import {LinearHalloweenGhostSmile} from "../icons/LinearHalloweenGhostSmile.js";
const styles={linear:LinearHalloweenGhostSmile};
function GhostSmile({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {GhostSmile};
