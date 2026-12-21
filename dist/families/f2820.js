import {createElement} from "react";
import {LinearHalloweenGhost} from "../icons/LinearHalloweenGhost.js";
const styles={linear:LinearHalloweenGhost};
function Ghost({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Ghost};
